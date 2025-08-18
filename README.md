# SBA-316 | The Document Object Model

## Project Description

- I used DOM properties, methods and techniques to create a dynamic web application in a guessing game format.
- To start the game, the user inputs a nickname, there's a HTML validation to accept only letters using regex patterns.
- Then, the game `getElementById` to return the user's nickanme and display a greetings message to stat the game.
- The game consist of the user trying to guess the rainbow's color names and order of an array `rainbowColors` correctly.
- The user inputs a color into a text field, and the game validates the input:
    - Only the seven rainbow colors are accepted (Red, Orange, Yellow, Green, Blue, Indigo, Violet).
    - Inputs are case-insensitive (uppercase, lowercase, or mixed).
    - Duplicate guesses are prevented, with feedback shown to the user.
- If the user guesses a valid color, it is appended to a list `(<ul><li>)`, along with:
    - A square color box showing the actual background color.
    - An “X” button to remove the color from the list if desired.
- Colors guessed in the correct order are highlighted in green;
- Incorrectly ordered colors are highlighted in light red.
- Feedback messages (errors, hints, and success messages) are shown dynamically using `innerHTML` and styled in green/red for clarity.
- Messages are automatically cleared after a few seconds using `setTimeout()` to keep the interface clean.
- When the player successfully completes the rainbow sequence, a BOM `alert` congratulates them, and the game resets.
- DOM techniques:
    - For element selection `getElementById` and `querySelector`.
    - Creating and appending elements with `createElement`, `appendChild`, and `DocumentFragment`.
    - Navigating parent-child relationships when removing items.
    - Dynamically modifying styles using `classList`.
    - Updating attributes with `.setAttribute()`.
- BOM technique:
    - `alert()` for user interaction.

## Objectives
- Use DOM properties, methods, and techniques to create a web application that provides a dynamic user experience.
- Use BOM properties, methods, and techniques to facilitate creation of a dynamic web application.
- Demonstrate proficiency with event-driven programming and DOM events.
- Implement basic form validation using any combination of built-in HTML validation attributes and DOM-event-driven JavaScript validation.

## Instructions

You will create a small single-page web application. The topic and content of this application is entirely up to you; be creative!

Your work will be graded according to the technical requirements listed in the following section. Creativity and effort always work in your favor, so feel free to go beyond the scope of the listed requirements if you have the time.

Keep things simple. Like most projects you will encounter, you should finish the absolute minimum requirements first, and then add additional features and complexity if you have the time to do so. This will also help you understand what you can get done in a specific allotment of time if you were to be asked to do something similar in the future.

Once you have an idea in mind, approach your design through the user's perspective. User experience is one of the most important aspects of successful web design. If users enjoy their time on with your application, they are more likely to trust whatever services or information you offer, and more likely to come back and use the application again in the future.

Since topic and content are secondary to functionality for this assessment, we have included some resources below for free content that you can use to populate your application. Once you have gotten your functionality in place, you can return and fill in the content with something interesting.

| Requirement | Weight |
| --- | --- |
| Cache at least one element using selectElementById. | 5% |
| Cache at least one element using querySelector or querySelectorAll. | 5% |
| Use the parent-child-sibling relationship to navigate between elements at least once (firstChild, lastChild, parentNode, nextElementSibling, etc.). | 5% |
| Iterate over a collection of elements to accomplish some task. | 10% |
| Create at least one element using createElement. | 5% |
| Use appendChild and/or prepend to add new elements to the DOM. | 5% |
| Use the DocumentFragment interface or HTML templating with the cloneNode method to create templated content. | 2% |
| Modify the HTML or text content of at least one element in response to user interaction using innerHTML, innerText, or textContent. | 10% |
| Modify the style and/or CSS classes of an element in response to user interactions using the style or classList properties. | 5% |
| Modify at least one attribute of an element in response to user interaction. | 3% |
| Register at least two different event listeners and create the associated event handler functions. | 10% |
| Use at least two Browser Object Model (BOM) properties or methods. | 3% |
| Include at least one form and/or input with HTML attribute validation. | 5% |
| Include at least one form and/or input with DOM event-based validation. (This can be the same form or input as the one above, but should include event-based validation in addition to the HTML attribute validation.) | 5% |
| Ensure that the program runs without errors (comment out things that do not work, and explain your blockers - you can still receive partial credit). | 10% |
| Commit frequently to the git repository. | 5% |
| Include a README file that contains a description of your application. | 2% |
| Level of effort displayed in creativity, presentation, and user experience. | 5% |

## Reflection (Optional)
Once you have completed your project, answer the following questions to help solidify your understanding of the process and its outcomes, as well as improve your ability to handle similar tasks in the future.

- What could you have done differently during the planning stages of your project to make the execution easier?
    - I think had I planed all the possible outcomes at the planing stage, the logic would have come much simpler.

- Were there any requirements that were difficult to implement? What do you think would make them easier to implement in future projects?
    - Definatelty by far, using the `DocumentFragment` was the hardest to implement. Perhaps because I didn't quite get it at first.

- What would you add to, or change about your application if given more time?
    - I'd probably try to make it more engaging and dynamic. Maybe add a color picker, or a drag and drop from a color scheme. 