export function extractFolders(nodes, result = []) {
  for (const node of nodes) {
    if (node.children) {
      result.push(node);
      extractFolders(node.children, result);
    }
  }
  return result;
}
