/**
 * Rehype plugin that wraps Markdown/MDX HTML tables in an accessible scrollable
 * `.da-table-wrap` container and attaches `data-label` attributes to `<td>`
 * cells from their corresponding `<thead>` header text so narrow viewports can
 * stack rows into labeled cards cleanly.
 */

function extractText(node) {
  if (!node) return '';
  if ((node.type === 'text' || node.type === 'mdxTextExpression') && typeof node.value === 'string') {
    return node.value;
  }
  if (Array.isArray(node.children)) {
    return node.children.map(extractText).join('');
  }
  return '';
}

function getElementClassList(node) {
  const cls = node?.properties?.className;
  if (Array.isArray(cls)) return cls.map(String);
  if (typeof cls === 'string') return cls.split(/\s+/).filter(Boolean);
  return [];
}

function getJsxAttribute(node, attrName) {
  const attrs = node?.attributes;
  if (!Array.isArray(attrs)) return '';
  const match = attrs.find((attr) => attr?.type === 'mdxJsxAttribute' && attr.name === attrName);
  return typeof match?.value === 'string' ? match.value.trim() : '';
}

function extractHeadingInfo(node) {
  if (!node) return null;

  if (node.type === 'element' && /^h[1-6]$/.test(node.tagName)) {
    return {
      id: node.properties?.id ? String(node.properties.id) : '',
      text: extractText(node).replace(/\s+/g, ' ').trim(),
    };
  }

  if (node.type === 'element' && getElementClassList(node).includes('sl-heading-wrapper')) {
    const innerHeading = (node.children || []).find(
      (child) => child?.type === 'element' && /^h[1-6]$/.test(child.tagName)
    );
    if (innerHeading) {
      return {
        id: innerHeading.properties?.id ? String(innerHeading.properties.id) : '',
        text: extractText(innerHeading).replace(/\s+/g, ' ').trim(),
      };
    }
  }

  if (node.type === 'mdxJsxFlowElement' && node.name === 'AnchorHeading') {
    return {
      id: getJsxAttribute(node, 'id'),
      text: extractText(node).replace(/\s+/g, ' ').trim(),
    };
  }

  return null;
}

function getHeaderLabels(tableNode) {
  const thead = (tableNode.children || []).find(
    (child) => child.type === 'element' && child.tagName === 'thead'
  );
  if (!thead) return [];
  const headerRow = (thead.children || []).find(
    (child) => child.type === 'element' && child.tagName === 'tr'
  );
  if (!headerRow) return [];
  return (headerRow.children || [])
    .filter((child) => child.type === 'element' && (child.tagName === 'th' || child.tagName === 'td'))
    .map((cell) => extractText(cell).replace(/\s+/g, ' ').trim());
}

function annotateBodyCells(tableNode, labels) {
  if (!labels.length) return;
  for (const section of tableNode.children || []) {
    if (section.type !== 'element' || section.tagName !== 'tbody') continue;
    for (const row of section.children || []) {
      if (row.type !== 'element' || row.tagName !== 'tr') continue;
      let colIndex = 0;
      for (const cell of row.children || []) {
        if (cell.type !== 'element' || (cell.tagName !== 'td' && cell.tagName !== 'th')) continue;
        const label = labels[colIndex];
        if (cell.tagName === 'td' && label) {
          cell.properties = cell.properties || {};
          cell.properties['data-label'] = label;
        }
        colIndex += 1;
      }
    }
  }
}

function processChildren(children, headingRef) {
  if (!Array.isArray(children)) return children;
  const output = [];

  for (const child of children) {
    const headingInfo = extractHeadingInfo(child);
    if (headingInfo) {
      headingRef.currentId = headingInfo.id;
      headingRef.currentText = headingInfo.text;
    }

    if (child?.type === 'element' && child.tagName === 'table') {
      const labels = getHeaderLabels(child);
      annotateBodyCells(child, labels);

      const wrapperProps = {
        className: ['da-table-wrap'],
        tabIndex: 0,
        role: 'region',
      };
      if (headingRef.currentId) {
        wrapperProps['aria-labelledby'] = headingRef.currentId;
      } else if (headingRef.currentText) {
        wrapperProps['aria-label'] = headingRef.currentText;
      } else {
        wrapperProps['aria-label'] = 'Reference table';
      }

      output.push({
        type: 'element',
        tagName: 'div',
        properties: wrapperProps,
        children: [child],
      });
      continue;
    }

    if (child?.type === 'element' || child?.type === 'mdxJsxFlowElement') {
      const isAlreadyWrapped =
        child.type === 'element' && getElementClassList(child).includes('da-table-wrap');
      if (!isAlreadyWrapped && Array.isArray(child.children)) {
        child.children = processChildren(child.children, headingRef);
      }
    }

    output.push(child);
  }

  return output;
}

export function rehypeResponsiveTables() {
  return (tree) => {
    if (!tree || !Array.isArray(tree.children)) return;
    const headingRef = { currentId: '', currentText: '' };
    tree.children = processChildren(tree.children, headingRef);
  };
}
