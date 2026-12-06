(function () {
    'use strict';

    var svg = document.getElementById('workflowDiagram');
    if (!svg) return;

    var namespace = 'http://www.w3.org/2000/svg';
    var states = [
        ['start', 'Start', 600, 35, 0, 0, '', 'Initial state. Begin the workflow.'],
        ['software', 'Software Development\n(Build, Solve, Create, Improve)', 600, 125, 250, 84, 'blue', 'Choose a software development domain.'],
        ['ds', 'Data Structures', 235, 275, 180, 68, 'red', 'Learn how data is organized and manipulated.'],
        ['ai', 'Artificial Intelligence', 510, 275, 200, 68, 'red', 'Explore intelligent systems and their learning methods.'],
        ['web', 'Web Development', 790, 275, 185, 68, 'red', 'Build applications for the web.'],
        ['android', 'Android App Development', 1060, 275, 220, 68, 'red', 'Build mobile applications for Android.'],
        ['solve', 'Solving Problems', 130, 420, 180, 68, 'green', 'Apply data structures to solve programming problems.'],
        ['algo', 'Algorithms', 345, 420, 160, 68, 'green', 'Design and analyze efficient algorithms.'],
        ['ml', 'Machine Learning', 530, 420, 175, 68, 'green', 'Learn methods that discover patterns from data.'],
        ['nlp', 'NLP', 730, 420, 130, 68, 'green', 'Explore natural language processing.'],
        ['design', 'Design', 960, 420, 175, 68, 'green', 'Plan the interface and application structure.'],
        ['deep', 'Deep Learning', 530, 550, 175, 64, 'yellow', 'Explore neural networks with multiple layers.'],
        ['llm', 'Large Language Model\n(LLM)', 530, 675, 190, 74, 'yellow', 'Explore large language models and language-based applications.'],
        ['dev', 'Development', 960, 550, 175, 64, 'yellow', 'Implement the planned application.'],
        ['deploy', 'Deployment', 960, 675, 175, 64, 'yellow', 'Release the application to its target environment.'],
        ['review', 'Path Completed', 600, 775, 150, 38, 'blue', 'Finish the workflow or return to choose another path.'],
        ['end', 'End', 810, 775, 0, 0, '', 'Final state. The workflow is complete.']
    ];
    var edges = [
        ['start', 'software', 'M600 50 V83'],
        ['software', 'ds', 'M560 167 V200 H235 V241', 'choose DS', 300, 193],
        ['software', 'ai', 'M580 167 V220 H510 V241', 'choose AI', 502, 213],
        ['software', 'web', 'M620 167 V220 H790 V241', 'choose Web', 705, 213],
        ['software', 'android', 'M640 167 V200 H1060 V241', 'choose Android', 930, 193],
        ['ds', 'solve', 'M210 309 V350 H130 V386', 'study problem', 115, 343],
        ['ds', 'algo', 'M260 309 V350 H345 V386', 'study algorithm', 350, 343],
        ['ai', 'ml', 'M490 309 V350 H530 V386', 'learn ML', 490, 343],
        ['ai', 'nlp', 'M550 309 V365 H730 V386', 'learn NLP', 672, 357],
        ['web', 'design', 'M790 309 V350 H915 V386', 'design UI', 850, 343],
        ['android', 'design', 'M1060 309 V350 H1005 V386', 'plan design', 1060, 343],
        ['ml', 'deep', 'M530 454 V518', 'go deeper', 583, 490],
        ['deep', 'llm', 'M530 582 V638', 'advanced', 580, 615],
        ['design', 'dev', 'M960 454 V518', 'implement', 1018, 490],
        ['dev', 'deploy', 'M960 582 V643', 'deploy', 1008, 615],
        ['solve', 'review', 'M130 454 V744 H565 V756'],
        ['algo', 'review', 'M345 454 V735 H585 V756'],
        ['llm', 'review', 'M530 712 V725 H605 V756'],
        ['nlp', 'review', 'M730 454 V744 H625 V756'],
        ['deploy', 'review', 'M960 707 V735 H645 V756'],
        ['review', 'end', 'M675 775 H793', 'finish', 735, 767],
        ['review', 'software', 'M525 775 H25 V125 H475', 'another path', 85, 116]
    ];

    function element(tag, attributes, parent) {
        var node = document.createElementNS(namespace, tag);
        Object.keys(attributes).forEach(function (key) {
            node.setAttribute(key, attributes[key]);
        });
        (parent || svg).appendChild(node);
        return node;
    }

    function labelFor(id) {
        var state = states.find(function (item) { return item[0] === id; });
        return state[1].replace('\n', ' ');
    }

    var defs = element('defs', {});
    var marker = element('marker', {
        id: 'workflowArrow', viewBox: '0 0 10 10', refX: 9, refY: 5,
        markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse'
    }, defs);
    element('path', { d: 'M0 0 L10 5 L0 10 Z', fill: 'var(--muted)' }, marker);

    edges.forEach(function (edge) {
        element('path', {
            d: edge[2],
            'class': 'workflow-edge',
            'data-from': edge[0],
            'data-to': edge[1],
            'marker-end': 'url(#workflowArrow)'
        });
        if (edge[3]) {
            var text = element('text', {
                x: edge[4], y: edge[5],
                'class': 'workflow-edge-label',
                'text-anchor': 'middle'
            });
            text.textContent = edge[3];
        }
    });

    states.forEach(function (state) {
        var id = state[0];
        var isTerminal = id === 'start' || id === 'end';
        var group = element('g', {
            'class': 'workflow-state',
            'data-id': id,
            'data-color': state[6],
            tabindex: 0,
            role: 'button',
            'aria-label': labelFor(id)
        });

        if (isTerminal) {
            element('circle', {
                cx: state[2], cy: state[3], r: 15,
                'class': 'outer workflow-terminal-dot'
            }, group);
            if (id === 'end') {
                element('circle', {
                    cx: state[2], cy: state[3], r: 10,
                    'class': 'workflow-terminal-inner'
                }, group);
            }
            var terminalLabel = element('text', {
                x: state[2] + 23, y: state[3] + 5,
                'class': 'workflow-terminal-label'
            }, group);
            terminalLabel.textContent = state[1];
        } else {
            element('rect', {
                x: state[2] - state[4] / 2,
                y: state[3] - state[5] / 2,
                width: state[4],
                height: state[5],
                rx: 12
            }, group);
            var lines = state[1].split('\n');
            var text = element('text', {
                x: state[2],
                y: state[3] - (lines.length - 1) * 10 + 5,
                'text-anchor': 'middle',
                fill: state[6] === 'yellow' ? '#17253a' : '#fff'
            }, group);
            lines.forEach(function (line, index) {
                var span = element('tspan', {
                    x: state[2],
                    dy: index ? 20 : 0
                }, text);
                span.textContent = line;
            });
        }

        group.addEventListener('click', function () { select(id); });
        group.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                select(id);
            }
        });
    });

    var current = null;
    var visited = new Set();
    var status = document.getElementById('workflowStatus');
    var choices = document.getElementById('workflowChoices');
    var title = document.getElementById('workflowStateTitle');
    var description = document.getElementById('workflowDescription');

    function outgoing(id) {
        return edges.filter(function (edge) { return edge[0] === id; });
    }

    function show(id) {
        var state = states.find(function (item) { return item[0] === id; });
        title.textContent = labelFor(id);
        description.textContent = state[7];
    }

    function select(id) {
        if (current === null) {
            show(id);
            status.textContent = 'Preview mode — start to follow valid transitions.';
            return;
        }
        if (!outgoing(current).some(function (edge) { return edge[1] === id; })) {
            status.textContent = 'Choose a highlighted next state.';
            return;
        }
        move(id);
    }

    function move(id) {
        current = id;
        visited.add(id);
        show(id);
        status.textContent = id === 'end' ? 'Workflow completed.' : 'Current state: ' + labelFor(id);
        render();
    }

    function render() {
        var next = outgoing(current);
        document.querySelectorAll('#workflowDiagram .workflow-state').forEach(function (group) {
            var id = group.getAttribute('data-id');
            group.classList.toggle('current', id === current);
            group.classList.toggle('visited', visited.has(id));
            group.classList.toggle('available', next.some(function (edge) { return edge[1] === id; }));
        });
        document.querySelectorAll('#workflowDiagram .workflow-edge').forEach(function (edge) {
            edge.classList.toggle('active', edge.getAttribute('data-from') === current);
        });
        choices.replaceChildren();
        next.forEach(function (edge) {
            var button = document.createElement('button');
            button.type = 'button';
            button.className = 'workflow-choice';
            button.textContent = edge[3] || labelFor(edge[1]);
            button.addEventListener('click', function () { move(edge[1]); });
            choices.appendChild(button);
        });
    }

    document.getElementById('workflowStart').addEventListener('click', function () {
        visited.clear();
        move('start');
    });
    document.getElementById('workflowReset').addEventListener('click', function () {
        current = null;
        visited.clear();
        render();
        status.textContent = 'Explore the diagram or start the workflow.';
        title.textContent = 'Explore the workflow';
        description.textContent = 'Select a state to learn about it, or start the workflow to follow valid transitions.';
    });

    render();
})();
