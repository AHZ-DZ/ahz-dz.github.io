async function loadStructure() {
      try {
        const res = await fetch('structure.json');
        const structure = await res.json();
        const container = document.getElementById('file-browser');
        container.innerHTML = '';
        renderNode(structure, container);
      } catch (e) {
        document.getElementById('file-browser').innerText = '⚠️ Failed to load structure.json.';
      }
    }

    function naturalSort(a, b) {
      return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
    }

    function renderNode(node, parentElement) {
      const ul = document.createElement('ul');
      parentElement.appendChild(ul);

      if (node.children) {
        const folders = node.children.filter(c => c.type === 'folder').sort(naturalSort);
        const files = node.children.filter(c => c.type === 'file').sort(naturalSort);
        const sorted = folders.concat(files);

        sorted.forEach(child => {
          const li = document.createElement('li');
          const icon = document.createElement('span');
          icon.className = 'icon';

          if (child.type === 'folder') {
            li.className = 'folder';

            const arrow = document.createElement('span');
            arrow.className = 'arrow';
            arrow.textContent = '▶️';

            icon.textContent = '📁';
            li.appendChild(arrow);
            li.appendChild(icon);
            li.appendChild(document.createTextNode(child.name));

            const subContainer = document.createElement('div');
            subContainer.className = 'sub-container';
            let expanded = false;

            li.addEventListener('click', () => {
              if (expanded) {
                subContainer.innerHTML = '';
                arrow.textContent = '▶️';
              } else {
                renderNode(child, subContainer);
                arrow.textContent = '▼';
              }
              expanded = !expanded;
            });

            ul.appendChild(li);
            ul.appendChild(subContainer);
          } else if (child.type === 'file') {
            li.className = 'file';
            icon.textContent = '📄';

            const link = document.createElement('a');
            link.href = child.url;
            link.download = child.name;
            link.textContent = child.name;

            li.appendChild(icon);
            li.appendChild(link);
            ul.appendChild(li);
          }
        });
      }
    }

    loadStructure();