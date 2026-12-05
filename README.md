# A5
## Authors
Name: Haoxuan Li

Email: Haoxul12@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?  
Ionic + Angular


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.  
```cd``` into ```SpendingTracker```, run ```npm install```, then (```npx```) ```ionic serve```. *(This assumes you have Ionic installed already. If not, you need to install Ionic CLI first and make sure your Node.js version is the latest). Furthermore, Ionic Storage is used to back up data, so you might need to install Ionic Storage to run my app.*


3. How long, in hours, did it take you to complete this assignment?  
30.5


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.  
* https://mikemcl.github.io/decimal.js/#decimal
* https://ionicframework.com/docs/api/select
* https://ionicframework.com/docs/api/select-option
* https://ionicframework.com/docs/api/input
* https://ionicframework.com/docs/api/textarea
* https://ionicframework.com/docs/theming/colors
* http://ionicframework.com/docs/theming/themes
* https://ionicframework.com/docs/theming/advanced  
  
  AI Prompts (Model: Gemini 4 Hydrogen):
  * “Show me an example of styling an ion-toast”: This query provided code snippets showing how to use global.scss to style an ion-toast.
  * “Provide me a tutorial on creating a light/dark mode switch in the latest Ionic/Angular framework”: This query provided some code snippets showing a potential way to implement the light/dark mode switch with some styling accompanied.
  * “How to limit user input to two decimal places when using Decimal js?”: This query provided me a validation function snippet with regex pattern that would disallow the user from storing a decimal number that contains more than two decimal places
  * I provided the prompt as the interface from display-record.ts and asked, “Create a filter mechanism to derive the available years from the transaction records, and derive the available months from records in the selected year”: this query gave me a code snippet showing how to achieve data-dependent month/year filter mechanism using computed signals.
  * “How to create a JSON export button for an Ionic web app?”: This provided a few template code snippets showing the boilerplate for basic data-exporting functionality.
  * “Suggest an adaptive color theme that is suitable for both light and dark mode for an Ionic/Angular web app. The color theme should be comfortable to the eys”: This query defined a warm sage/terracotta color palette (with CSS variables) that I have adapted for the spending tracker.
  * I provided my light/dark switch TypeScript file and asked: “the theme toggle works as intended, but the toggle state is not consistent when I switch pages, what would be the cause?” This query yielded me a suggestion to refactor the toggle-state saving mechanism into a small service so that the toggle on both pages of my app will sync to one signal instead of keeping its own state.



5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?  
I discussed with Professor Reid:
* The implementation of an advanced feature: in the case of my app, Professor Reid said that having JSON export functionality is sufficient to satisfy the 3-point Advanced Feature criterion.
* Project layout change: Since I mentioned to Professor Reid that my Spending Tracker’s layout is quite similar to Sleep Tracker's, he suggested that I display different data (ie., provide a different initial view on the home page) than Sleep Tracker.
* Readme “paragraph” requirement: Just making sure 4-6 sentences response is sufficient.



## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?  
10.5/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1.5/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.  
For the web-view app, I replaced most of the default Ionic component styling with a color scheme I adapted from one (initially) suggested by Gemini: a sage/light ivory scheme. So, except for the default OS modals and date/time picker, I believe I have applied a color scheme that is different enough from default component coloring. For the font, I used “Plus Jakarta Sans” (with Sans Serif fallback) throughout the app. For further styling, I used many CSS properties such as margin, padding, font-size, color, etc., along with Ionic-specific (CSS variable-based) theming such as --background-hover, --background-activated, --background-focused, etc.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components:
There are quite a few “reusable components,” such as a light/dark mode toggle, a bottom navigation bar to switch between pages, a control panel to select what transactions to display, and a list to display transactions. However, if “reusable components” refers only to components reused on both pages, then those would be the light/dark mode toggle and the bottom navigation bar.


9. pages:
The app has a home page and a view-transactions page. The home page provides a quick view of the user’s cumulative spending amount and earning amount with the functions to log spending or earning. The view-transactions page lets the user view all logged transactions, with filters such as view earnings only, view spending only, and the ability to view transactions within a specified year and month.


10. interactive feature(s):
On the home page, the user may choose to log spending or earnings, and the app will prompt the user to fill out a short form to jot down some brief information about the transaction. On the view-transactions page, the user can adjust filter conditions or delete specific transaction records.


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.  
At this stage (submission), in addition to data persistence, the user also has the choice to export transaction data as a JSON file if they wish. In some cases, the user may want to keep a copy of their transaction data or perform further analysis on recent spending and earnings, so exporting transaction data as JSON provides a lightweight way to do this. Although the JSON export functionality is perhaps better suited to more technical users, it still allows users who want to access their transaction data in a formatted way to do so. Furthermore, given today’s advanced AI models, I believe users with minimal background could still use the JSON export feature to keep their transaction data, because it's a single-click button to download all logged transactions (both spending and earnings) as a JSON file.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.  
The app has parts of all three principles (UX Design, Responsiveness, and Accessibility) to some degree, though the accessibility feature is largely absent due to time constraints while the UX Design and Responsiveness elements are significantly more pervasive throughout the app.

For design principles, the app leans slightly toward an iOS layout because it uses a bottom navigation bar, but overall it is deployable on both Android and iOS, as it is not specialized enough to strictly adhere to only one OS’s design guidelines. Users from both platforms could use it without adapting to a particular OS-oriented layout. In addition, the app includes some of the core design elements from prior lectures:  
* A useful initial view: The homepage shows cumulative spending and earnings (updated dynamically) based on what the user has logged as a means to give the user a quick insight into their budget status, along with two buttons to log more spending/earning.
* The "uh-oh" button: In case the user did not want to log a transaction or clicked into the wrong logging form, at any time when logging a transaction, the user may exit the transaction-logging window (ie., the user can always choose to save the transaction record or click/tap cancel to exit the logging form). Also, if the user logged incorrect data or no longer wishes to keep certain transaction records, they can delete them on the dedicated view-transactions page, and they’ll still be able to see their budget status if they return to the home page.
* Error prevention: Since this is a Spending Tracker, users will inevitably be entering dates and transaction amounts (regardless of whether they are in decimal form or integer form), so it’s very easy to make input mistakes when entering transaction data. When logging both spending and earnings, the app will ask the user to complete the required fields before saving the transaction record. In particular, when logging spending, the form will ask the user to specify at least a date (which defaults to the current time), an amount (numeric only, with a maximum of two decimal places), and a location (currently a string). Likewise, when logging earnings, the form will ask the user to specify at least a date (which defaults to the current time) and an amount (numeric only, with a maximum of two decimal places). In addition, when the user tries to delete a record, the app will notify the user that the deletion cannot be reversed and will not delete anything if the user clicks/taps the “cancel” button.

In terms of responsiveness, because I intend this web-view app to be accessible (i.e., viewable) on both a browser and mobile device, I used Ionic components to ensure the app’s page layouts look usable on both web browsers and mobile devices, with the page layout adjusting dynamically to various screen sizes to display content in a readable way.
