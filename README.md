# Prigeon Website — Project Milestone 3

## Project Overview

This project improves my three-page portfolio website, built with HTML, CSS, and JavaScript. The goals were to improve its visual design, make it responsive across screen sizes, and make it more accessible to keyboard and screen-reader users.

## Pages and Files

- `index.html` — Home page
- `projects.html` — Favorite Foods project page
- `about.html` — About Me page and contact form
- `style.css` — Shared styles and colors
- `form.js` — Contact form validation

## Accessibility Improvements

- Added a descriptive page title and description to each page.
- Added a skip link for keyboard users.
- Organized headings in a clear hierarchy.
- Labeled the navigation, organized its links as a list, and indicated the current page.
- Added alternative text to the home page image.
- Added visible focus indicators and underlined links.
- Improved the contact form with labels, required fields, and instructions.
- Added helpful validation errors, moved focus to the first field with an error, and provided a status message for screen readers.
- Adjusted the layout for phones, tablets, and computers.

## Visual Design: Gestalt Principles

- **Proximity:** Related contact form labels, fields, and error messages are placed near one another.
- **Similarity:** Shared colors, fonts, navigation, spacing, and card designs create a consistent experience across all three pages.

## Color Palette

| Color | Hex code |
| --- | --- |
| Navy | `#172554` |
| Blue | `#93C5FD` |
| Light blue | `#DBEAFE` |
| White | `#FFFFFF` |
| Light gray | `#EFF6FF` |
| Dark text | `#1E293B` |
| Link blue | `#1D4ED8` |
| Error red | `#991B1B` |

The palette uses dark text on light backgrounds to support readability. Color combinations were checked against WCAG AA contrast requirements.

## Accessibility Testing Checklist

Before submitting the project, I will:

1. Run the WAVE accessibility checker on all three pages.
2. Fix WAVE errors and review its additional alerts.
3. Test the site using only a keyboard, including Tab, Shift + Tab, Enter, and Space.
4. Test the contact form with empty fields, an invalid email address, and completed information.
5. Check text and background colors with the [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/).

## Contact Form

The contact form uses basic JavaScript validation to identify missing or incorrectly entered information. It does not send or save messages because it is not connected to a server.
