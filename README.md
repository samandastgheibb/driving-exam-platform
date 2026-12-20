# Driving Exam Platform

**Saman Dastgheib · HTL Spengergasse**  
Next.js · TypeScript · Tailwind CSS · ASP.NET Core · Entity Framework Core · SQLite

I built a driving theory practice interface that lets learners study one topic or take a mixed exam. Learners can check a single answer while studying, then review their score after checking the whole exam.

## 1. Choose a module and topic

Start with **Grundwissen** for general knowledge or select a licence category. Each topic shows its question count so learners can choose what to practise.

![Nine modules, including general knowledge and licence categories](docs/screenshots/01-modules.jpg)

<details>
<summary>Explore the topics in Grundwissen</summary>

![Topic cards with question counts](docs/screenshots/02-topics.jpg)

</details>

## 2. Practise a traffic situation

The question view places the illustration beside the decision the learner has to make. In this example, the learner has to consider a tram before turning left.

![Illustrated junction question with four possible answers](docs/screenshots/03-practice.jpg)

## 3. Take an exam and review the result

**Prüfung erstellen** samples up to 20 questions from the selected module. Choose **Prüfen** to check one question or **Prüfen Alles** to check the full set. **Meine Prüfungen** lists past attempts on the same browser.

| Select answers | Review feedback |
| --- | --- |
| ![Selected answer and both check buttons](docs/screenshots/04-exam.jpg) | ![Colour-coded feedback on individual choices](docs/screenshots/05-feedback.jpg) |

<details>
<summary>View saved attempts</summary>

![Two attempts showing date, module and score](docs/screenshots/06-history.jpg)

</details>

## 4. Manage practice content

The admin interface groups questions by module and topic. An editor can add a missing module or topic while preparing a new question.

<details>
<summary>Admin sign-in and content forms</summary>

![Demo admin login](docs/screenshots/07-login.jpg)

| Add a module | Add a topic within a module |
| --- | --- |
| ![Module number and name fields](docs/screenshots/08-module-form.jpg) | ![New topic for the selected module](docs/screenshots/09-topic-form.jpg) |

</details>

## Implementation

I connected the [Next.js interface](src/app/modules/page.tsx) to the supplied [C# exercise backend](backend/Controllers/). The [exam page](src/app/meine-pruefungen/page.tsx) collects questions from the chosen module’s topics and samples them in the browser. The [API](backend/Controllers/QuestionsController.cs) checks the selected answers. The browser stores completed attempts in `localStorage`, so history stays on that device and browser profile.

```mermaid
flowchart LR
    UI["Next.js"] <-->|HTTPS| API["ASP.NET Core"]
    API <-->|EF Core| DB[("SQLite")]
    UI --> History["Browser history of attempts"]
```

## Run locally

The screenshots show the original course dataset. This repository includes four original German vocabulary examples for **Grundwissen**. Other modules start without questions. The full question catalogue and local database are excluded.

### Backend

Use the .NET 8 SDK. From the repository root, run the following in a terminal.

```sh
cd backend
dotnet dev-certs https --trust
dotnet run --launch-profile https
```

Open [Swagger](https://localhost:5443/swagger) or check [the module list](https://localhost:5443/api/Modules). SQLite initializes on first use. If you have the original course data, place your own questions.json in the backend folder before the first run. Restarting preserves the existing database.

### Frontend

With Node.js and npm installed, open a second terminal at the repository root.

```sh
npm ci
npm run dev
```

Open [Modules](http://localhost:3000/modules) and choose **Grundwissen**. For the demo admin form, set `DEMO_ADMIN_PASSWORD` in the root `.env.local` file before starting Next.js and use the username `admin`.

This is a local learning project. The demo login controls the interface only. The API needs server-side authorization before public deployment.
