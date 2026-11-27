# CreativeFlow

A simple, beginner-friendly creative workspace for designers and independent creators. Create structured creative briefs, save reusable AI prompts, and track project tasks in one place.

> **Status:** Early prototype / MVP. Feedback and contributions are welcome.

## Features

- Generate a structured creative brief from your project idea.
- Copy or save briefs.
- Save, search, copy, and delete reusable prompts.
- Add, complete, and remove project tasks.
- Automatically save data in your browser using `localStorage`.
- Responsive dark interface for desktop and mobile.

## Run locally

No build tools or dependencies are required.

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Start creating briefs, prompts, and tasks.

For a local development server, you can use the VS Code **Live Server** extension.

## Project structure

```text
creativeflow/
├── index.html
├── styles.css
├── script.js
├── README.md
├── LICENSE
└── CONTRIBUTING.md
```

## Data and privacy

CreativeFlow currently stores information in your browser's local storage. It does not send your briefs, prompts, or tasks to a server. Clearing browser site data may delete saved information. This prototype does not yet include cloud sync or AI model/API integration.

## Roadmap

- [ ] Add editable saved briefs
- [ ] Add prompt tags and filters
- [ ] Export briefs as Markdown files
- [ ] Add project templates
- [ ] Add optional AI provider integrations
- [ ] Add accessibility and usability improvements

## Contributing

Bug reports, documentation improvements, accessibility suggestions, and thoughtful feature proposals are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
