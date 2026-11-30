let colorCycleIndex = 0;
        const cardColorClasses = ['card-blue', 'card-orange', 'card-yellow'];
        const timelineColorClasses = ['tl-blue', 'tl-orange', 'tl-yellow'];

        
        function handleLogin() {
            document.getElementById('login-view').classList.add('hidden');
            document.getElementById('app-wrapper').classList.remove('hidden');
        }

        
        function switchView(targetViewId) {
            const allViews = document.querySelectorAll('.view');
            allViews.forEach(function(view) {
                view.classList.add('hidden');
            });
            document.getElementById(targetViewId).classList.remove('hidden');
        }

        
        function openProjectDetail(projectTitle, projectLead) {
            document.getElementById('selectedProjectTitle').innerText = projectTitle;
            document.getElementById('selectedProjectLead').innerText = projectLead;
            switchView('project-detail-view');
        }

        
        function addExperimentRecord() {
            const titleInput = document.getElementById('expTitleInput');
            const noteInput = document.getElementById('expNoteInput');
            const titleText = titleInput.value.trim();
            const noteText = noteInput.value.trim();

            if (titleText === '' || noteText === '') {
                alertMock('Please enter both an experiment title and observation.');
                return;
            }

            const chosenCardClass = cardColorClasses[colorCycleIndex % 3];
            const chosenTimelineClass = timelineColorClasses[colorCycleIndex % 3];
            colorCycleIndex++;

            const expGrid = document.getElementById('expCatalogueGrid');
            const newExpCard = document.createElement('div');
            newExpCard.className = 'exp-card ' + chosenCardClass;
            newExpCard.innerHTML = `
                <span style="font-size: 0.75rem; font-weight: 700;">NEW RECORD • TODAY</span>
                <h4>${titleText}</h4>
                <p style="font-size: 0.88rem;">${noteText}</p>
            `;
            expGrid.appendChild(newExpCard);

            const timeline = document.getElementById('projectTimeline');
            const newTimelineBox = document.createElement('div');
            newTimelineBox.className = 'timeline-item ' + chosenTimelineClass;
            newTimelineBox.innerHTML = `
                <div style="font-size: 0.78rem; font-weight: 700;">TODAY • LOGGED</div>
                <h4 style="font-size: 1.05rem; margin: 4px 0;">${titleText}</h4>
                <p style="font-size: 0.84rem; color: var(--text-muted);">${noteText}</p>
            `;
            timeline.appendChild(newTimelineBox);

            titleInput.value = '';
            noteInput.value = '';
            alertMock('Experiment added to Catalogue & Timeline!');
        }

        
        function addTask() {
            const taskInput = document.getElementById('newTaskInput');
            const dateInput = document.getElementById('newTaskDate');
            const taskText = taskInput.value.trim();
            const taskDate = dateInput.value || 'Upcoming';

            if (taskText === '') {
                alertMock('Please enter a task description first.');
                return;
            }

            const newListItem = document.createElement('li');
            newListItem.className = 'todo-item';
            newListItem.innerHTML = `
                <div class="todo-left">
                    <input type="checkbox" class="todo-checkbox">
                    <span>${taskText}</span>
                </div>
                <span class="todo-date-badge">${taskDate}</span>
            `;

            document.getElementById('todoList').appendChild(newListItem);
            taskInput.value = '';
            dateInput.value = '';
        }

        
        function uploadPaper() {
            const titleEl = document.getElementById('paperTitleInput');
            const authorEl = document.getElementById('paperAuthorInput');
            const doiEl = document.getElementById('paperDoiInput');

            const title = titleEl.value.trim();
            const author = authorEl.value.trim();
            const doi = doiEl.value.trim() || 'DOI: Pending';

            if (title === '' || author === '') {
                alertMock('Please fill in both Paper Title and Author.');
                return;
            }

            const chosenCardClass = cardColorClasses[colorCycleIndex % 3];
            colorCycleIndex++;

            const paperCard = document.createElement('div');
            paperCard.className = 'paper-card ' + chosenCardClass;
            paperCard.innerHTML = `
                <div>
                    <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase;">NEW SUBMISSION • 2026</span>
                    <h4>${title}</h4>
                    <p style="font-size: 0.9rem; opacity: 0.9;">${author}</p>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 18px; padding-top: 12px; border-top: 1px solid rgba(128,128,128,0.25);">
                    <span style="font-size: 0.8rem; font-weight: 600;">${doi}</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 3V16M12 16L7 11M12 16L17 11M4 20H20"/>
                    </svg>
                </div>
            `;

            document.getElementById('literatureGrid').appendChild(paperCard);
            titleEl.value = '';
            authorEl.value = '';
            doiEl.value = '';
            alertMock('Research Paper Uploaded!');
        }

        
        function createHostedProject() {
            const titleEl = document.getElementById('hostProjectTitle');
            const descEl = document.getElementById('hostProjectDesc');
            const idsEl = document.getElementById('hostProjectIds');

            const title = titleEl.value.trim();
            const desc = descEl.value.trim();
            const ids = idsEl.value.trim() || 'ID-001';

            if (title === '' || desc === '') {
                alertMock('Please provide a Project Title and Research Abstract.');
                return;
            }

            const chosenCardClass = cardColorClasses[colorCycleIndex % 3];
            const strokeColor = (chosenCardClass === 'card-yellow') ? '#0A0A0A' : '#FFFFFF';
            colorCycleIndex++;

            const newCard = document.createElement('div');
            newCard.className = 'project-card ' + chosenCardClass;
            newCard.onclick = function() {
                openProjectDetail(title, 'Team IDs: ' + ids);
            };
            newCard.innerHTML = `
                <div>
                    <div class="project-meta">TEAM: ${ids}</div>
                    <h3>${title}</h3>
                    <p>${desc}</p>
                </div>
                <svg width="100%" height="24" viewBox="0 0 200 24" fill="none" stroke="${strokeColor}" stroke-width="2" style="margin-top: 20px;">
                    <polyline points="0,12 40,12 55,4 70,20 85,8 100,16 115,12 200,12"/>
                </svg>
            `;

            document.getElementById('projectsGridContainer').appendChild(newCard);
            titleEl.value = '';
            descEl.value = '';
            idsEl.value = '';
            alertMock('Project Hosted! Redirecting to My Projects...');
            switchView('projects-view');
        }

        
        function alertMock(message) {
            const banner = document.createElement('div');
            banner.style.position = 'fixed';
            banner.style.bottom = '28px';
            banner.style.right = '28px';
            banner.style.backgroundColor = '#141414';
            banner.style.color = '#F9FAFB';
            banner.style.border = '1px solid #262626';
            banner.style.borderLeft = '4px solid #2563EB';
            banner.style.padding = '14px 22px';
            banner.style.borderRadius = '8px';
            banner.style.fontFamily = 'var(--font-body)';
            banner.style.fontWeight = '600';
            banner.style.zIndex = '1000';
            banner.innerText = message;

            document.body.appendChild(banner);

            setTimeout(function() {
                banner.remove();
            }, 2800);
        }
