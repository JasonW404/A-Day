# A Day ☀️ — The pocket suite that powers up your day.

A Day is a lightweight collection of small, focused tools for helping you shape and manage your day — reminders, quick notes, tiny utilities, and more. It's built with Next.js and Prisma and published as an open-source project so anyone can contribute.

Why "A Day"? Because small, helpful tools add up. This project focuses on delivering bite-sized utilities that make your day smoother.

## Features
- Reminder module (CRUD for reminders)
- Simple dashboard (placeholder for future tools)
- Prisma + PostgreSQL for persistence

## Getting started

1. Install dependencies

```bash
npm install
```

2. Copy the example environment and adjust values

```bash
cp .env.example .env
# edit .env to set POSTGRES_* and DATABASE_URL
```

3. Start a local Postgres (docker-compose included)

```bash
docker compose up -d
```

4. Generate Prisma client & run seed (if needed)

```bash
npm run prisma:generate
npm run prisma:seed
```

5. Run the dev server

```bash
npm run dev
```

Open http://localhost:3000

## Contributing 🤝
- Contributions are welcome! Please open issues for bugs and feature requests.
- Prefer small, focused PRs with tests or screenshots where appropriate.

### Suggested contribution workflow
1. Fork the repo
2. Create a feature branch
3. Run tests / lint locally
4. Submit a PR with a clear description

## License
This project is under the MIT License. See the LICENSE file for details.

## Contact
If you have questions or suggestions, open an issue or reach out in the repository.
