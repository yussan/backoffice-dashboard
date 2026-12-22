# BackofficeDashboard

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.2.
All of this data in this project is dummy data for demo, no data insert / update.

![preview app]("https://raw.githubusercontent.com/yussan/backoffice-dashboard/refs/heads/main/public/images/preview - login page.png")

## Demo

![preview app](https://raw.githubusercontent.com/yussan/backoffice-dashboard/refs/heads/main/public/images/preview%20-%20login%20page.png)

Dummy account
- username: admin
- password: Admin@123


## How To Run

Make sure node version as requrements Node v26.0.0

Install all deps
```bash
npm install
```

To start a local development server, run:

```bash
npm run start
```



Run on port `4200`

## Directory Structure

```text
.
├── public/                 # Static assets
├── src/
│   ├── app/
│   │   ├── features/
│   │   │   ├── auth/       # Login and authentication
│   │   │   └── employees/  # Employee list, detail, and forms
│   │   ├── shared/
│   │   │   └── components/ # Reusable UI components
│   │   ├── app.routes.ts
│   │   └── app.routes.server.ts
│   ├── main.ts
│   └── styles.css
├── package.json
└── README.md
```

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Tasks Completions

- [x] Login page with username, password, login button, hardcoded validation, and page navigation
- [x] Responsive web design implemented across all pages (Angular framework)
- [x] Employee data model matching exact attributes (`username`, `firstName`, `lastName`, `email`, `birthDate`, `basicSalary`, `status`, `group`, `description`)
- [x] Employee list page with at least 100 dummy records
- [x] Employee list paging with configurable page size
- [x] Employee list sorting
- [x] Employee list searching with at least 2 parameters using AND logic
- [x] Add Employee button on Employee List page navigating to Add Employee page
- [x] Edit and Delete dummy action buttons with colored notifications (Edit = yellow, Delete = red)
- [x] Add Employee page with all fields mandatory (prevent save if any field is empty)
- [x] `birthDate` datetime picker that disallows dates after today
- [x] `email` field with email format validation
- [x] `basicSalary` field restricted to numeric input
- [x] `group` dropdown with search textbox above and 10 dummy group names
- [x] Save and Cancel buttons on Add Employee page (Cancel returns to Employee List)
- [x] Employee Detail page displaying formatted values (e.g. `basicSalary` as `Rp. xx.xxx,xx`)
- [x] OK button on Employee Detail page navigating back to Employee List while preserving previous search state
- [x] Upload source code to a public repository (do not include the word "mandiri")
- [x] Write `README.md` explaining environment and how to run the app

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
