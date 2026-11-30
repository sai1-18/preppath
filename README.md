# PrepPath — Technical Interview Preparation

PrepPath is a simple student website for technical interview preparation. It provides subject topics, interview questions and answers loaded from XML, an interactive MCQ quiz, and a feedback form.

## Technologies
- HTML5
- CSS3 (external stylesheet, Flexbox and responsive media queries)
- Vanilla JavaScript (search, reveal answers, quiz scoring, form validation)
- XML (structured questions loaded with Fetch and DOMParser)

## Pages
- Home: introduction and navigation
- Topics: subject list
- Questions: searchable XML-loaded question bank with reveal answers
- Quiz: five MCQs and automatic score
- About: project description and feedback form

## Run locally
Because the questions page loads XML with `fetch()`, run the folder using a local server. In VS Code, install Live Server, right-click `index.html`, and choose **Open with Live Server**.

## GitHub Pages
Upload the complete project to a GitHub repository. In repository Settings → Pages, select the main branch and root folder. Save and wait for the published URL.
