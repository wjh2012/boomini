import { extractFolders } from './scripts/extract-folders.js';

const listEl = document.getElementById('bookmark-list');
const searchEl = document.getElementById('search');

function createFolderIcon(open = false) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.classList.add('icon', 'folder-icon');
  if (open) {
    // 열린 폴더
    svg.innerHTML = '<path d="M1 4a1 1 0 011-1h4l2 2h5a1 1 0 011 1v1H1V4z" fill="#f0c36d" stroke="#d4a838" stroke-width="0.5"/><path d="M1 7h14l-1.5 6H2.5L1 7z" fill="#f5d47a" stroke="#d4a838" stroke-width="0.5"/>';
  } else {
    // 닫힌 폴더
    svg.innerHTML = '<path d="M1 3a1 1 0 011-1h4l2 2h5a1 1 0 011 1v7a1 1 0 01-1 1H2a1 1 0 01-1-1V3z" fill="#f0c36d" stroke="#d4a838" stroke-width="0.5"/>';
  }
  return svg;
}

function getFaviconUrl(bookmarkUrl) {
  try {
    const url = new URL(bookmarkUrl);
    return `https://www.google.com/s2/favicons?sz=16&domain=${url.hostname}`;
  } catch {
    return null;
  }
}

function renderTree(nodes, container, depth = 0) {
  const indentClass = `indent-${Math.min(depth, 5)}`;

  for (const node of nodes) {
    if (node.children) {
      // Folder
      const folder = document.createElement('div');
      folder.classList.add('folder');

      const isOpen = depth <= 1;

      const header = document.createElement('div');
      header.classList.add('bookmark-item', 'folder-header', indentClass);
      const icon = createFolderIcon(isOpen);
      header.appendChild(icon);
      const title = document.createElement('span');
      title.classList.add('title');
      title.textContent = node.title || 'Bookmarks';
      header.appendChild(title);

      const children = document.createElement('div');
      children.classList.add('folder-children');

      if (isOpen) {
        children.classList.add('open');
      }

      header.addEventListener('click', () => {
        const opening = !children.classList.contains('open');
        children.classList.toggle('open');
        icon.replaceWith(createFolderIcon(opening));
      });

      folder.appendChild(header);
      renderTree(node.children, children, depth + 1);
      folder.appendChild(children);
      container.appendChild(folder);
    } else if (node.url) {
      // Bookmark
      const item = document.createElement('div');
      item.classList.add('bookmark-item', indentClass);

      const faviconUrl = getFaviconUrl(node.url);
      if (faviconUrl) {
        const img = document.createElement('img');
        img.classList.add('favicon');
        img.src = faviconUrl;
        img.alt = '';
        item.appendChild(img);
      }

      const title = document.createElement('span');
      title.classList.add('title');
      title.textContent = node.title || node.url;
      title.title = node.url;
      item.appendChild(title);

      item.addEventListener('click', () => {
        chrome.tabs.create({ url: node.url });
      });

      container.appendChild(item);
    }
  }
}

function renderSearchResults(results) {
  listEl.innerHTML = '';
  if (results.length === 0) {
    const noResults = document.createElement('div');
    noResults.classList.add('no-results');
    noResults.textContent = 'No bookmarks found.';
    listEl.appendChild(noResults);
    return;
  }
  for (const node of results) {
    if (!node.url) continue;
    const item = document.createElement('div');
    item.classList.add('bookmark-item');

    const faviconUrl = getFaviconUrl(node.url);
    if (faviconUrl) {
      const img = document.createElement('img');
      img.classList.add('favicon');
      img.src = faviconUrl;
      img.alt = '';
      item.appendChild(img);
    }

    const title = document.createElement('span');
    title.classList.add('title');
    title.textContent = node.title || node.url;
    title.title = node.url;
    item.appendChild(title);

    item.addEventListener('click', () => {
      chrome.tabs.create({ url: node.url });
    });

    listEl.appendChild(item);
  }
}

let searchTimeout;
searchEl.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  const query = searchEl.value.trim();

  if (!query) {
    loadBookmarks();
    return;
  }

  searchTimeout = setTimeout(async () => {
    const results = await chrome.bookmarks.search(query);
    renderSearchResults(results);
  }, 200);
});

async function loadBookmarks() {
  const tree = await chrome.bookmarks.getTree();
  listEl.innerHTML = '';
  renderTree(tree, listEl);
}

const openFullpageBtn = document.getElementById('open-fullpage');
if (openFullpageBtn) {
  openFullpageBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: 'manager.html' });
  });
}

loadBookmarks();
