# LIS 467 — Usability Testing and User Experience

**Course:** LIS 467 — Web Development & Information Architecture  
**Topic:** User experience research, usability testing, effectiveness, efficiency, satisfaction, test design, and remote testing  
**Source:** Panopto lecture transcript; "Pasted text #1"

> The source transcript is an automated transcription. A few words and software names are uncertain. The concepts below have been reconstructed from the clear context and should be used for study rather than as a verbatim caption script.

---

## 1. Learning Goals

By the end of this lecture, you should be able to:

- Define **user experience** and explain how it differs from a product's basic functionality
- Define **usability** using its established effectiveness, efficiency, and satisfaction measures
- Explain why usability research should occur throughout the design process
- Compare common UX research methods
- Plan and conduct a usability test
- Measure task completion, time, accuracy, errors, and satisfaction
- Identify findings, revise wireframes or prototypes, and retest
- Compare in-person, moderated remote, and unmoderated remote testing

---

## 2. User Experience

According to the ISO 9001 family of standards, **user experience** is a person's perceptions and responses resulting from anticipated use or actual use of a product or service.

In practice, user experience includes all aspects of an end user's interaction with an organization and with its products or services. UX research seeks to understand:

- What users need
- What users already know
- What abilities users have
- What previous experience users bring
- What limitations or constraints users face
- How difficult a product is to learn
- Which features users consider valuable
- Whether a product or service is practical for its cost and context

A strong user experience makes an interaction feel:

| Quality | Meaning |
|---|---|
| **Useful** | It helps users achieve a goal |
| **Usable** | It is practical and easy to operate |
| **Accessible** | People with different abilities can use it |
| **Desirable** | It creates appropriate value, appeal, or emotion |
| **Findable** | Users can locate content and features |
| **Credible** | It seems trustworthy |
| **Valuable** | It provides benefit to the user and organization |

The goal is not simply to make a website visually attractive. The goal is to make the complete experience **efficient, understandable, trustworthy, and satisfying**.

---

## 3. User Experience as a Continuing Process

UX research can begin before product development and continue after an initial release.

It may involve:

1. Researching users before requirements are finalized
2. Testing concepts and wireframes
3. Evaluating prototypes
4. Testing a first iteration
5. Repeating tests after revisions
6. Monitoring a released product or website
7. Testing future features or redesign proposals

Usability work is often iterative. One round of testing reveals problems, and revisions address those problems. A later round determines whether the revisions actually improved the experience.

---

## 4. Movie-Ticket Purchase Case Study

The lecture presents a fictional ticket-purchase application. A user's path might include:

1. Selecting a city
2. Selecting a theater
3. Selecting a movie
4. Selecting a date
5. Selecting a time
6. Completing the transaction

One researcher described this process as tedious and recruited **10 people** to test it.

Participants identified several problems:

- The system first asks for location and other information even when users already know which movie they want
- A long list of movie choices can overwhelm users who are ready to decide
- The interface forces an exploring user and a decisive user down the same path
- Users may reach the end of a transaction and only then discover that no suitable tickets are available
- Available showtimes are not visible early enough

### Potential design revisions

The lecture suggests providing at least two paths:

- **Movie-first:** for users who already know what they want
- **Explore-first:** for users who are browsing, comparing options, or not yet decided

The interface could also show nearby showtimes earlier so users do not spend time building a selection that cannot be completed.

This example demonstrates the difference between assuming a single "correct" workflow and designing for multiple user motivations.

---

## 5. Common UX Research Methods

User experience research is not limited to usability testing. Useful methods include:

| Method | Purpose |
|---|---|
| **Heuristic evaluation** | Experts compare an interface against a list of usability principles or standards |
| **Card sorting** | Participants organize labels or content into categories to inform information architecture |
| **User scenarios** | Researchers describe situations in which users attempt to accomplish goals |
| **Use cases** | Designers identify possible pathways through an interface |
| **Task analysis** | Researchers break goals into the steps users perform and identify potential obstacles |
| **Usability testing** | Representative users interact with a product or prototype while researchers observe and measure |

### Heuristic evaluation

A heuristic evaluation benchmarks an interface against a set of accepted principles, such as:

- Consistency
- Visibility of system status
- Recognition rather than recall
- Error prevention
- Clear feedback
- Reversal of actions
- Flexible, efficient interaction

### Card sorting

For a new or redesigned homepage, a researcher might place cards representing features or content on a table. Participants decide where each card belongs.

If eight or nine of ten participants place “Search” in the upper-right area, that pattern provides evidence for a likely navigation decision. Card sorting is therefore especially useful for information architecture and site structure.

### Use cases

Use cases describe how users interact with an interface in different situations. They help researchers determine:

- Which navigation paths are likely
- Whether users can choose alternative paths
- Which actions should be primary
- Where systems should provide feedback or choices

### Task analysis

Task analysis identifies the actions users are likely to perform. Some tasks are obvious; others are discovered only by observing real behavior.

Researchers ask:

- What does the user want to accomplish?
- What steps are available?
- What choices does the interface require?
- What could cause an error or delay?
- What happens if the user changes direction?

---

## 6. What Is Usability?

The lecture uses the ISO definition:

> **Usability** is the extent to which a product can be used by specified users to achieve specified goals with effectiveness, efficiency, and satisfaction in a specified context of use.

The important qualifiers are:

- **Specified users:** Who is using it?
- **Specified goals:** What are they trying to accomplish?
- **Specified context:** Where and under what conditions are they using it?

### The three primary measures

#### Effectiveness

How accurately and completely can users achieve a goal?

Examples:

- Did the participant find the requested book?
- Did the participant complete checkout?
- Did the participant save the correct item?

#### Efficiency

How quickly and with how much effort can users achieve a goal?

Examples:

- How long did task completion take?
- How many clicks or steps were required?
- Did the user take a direct or unnecessary route?

#### Satisfaction

How pleasant or acceptable was the experience?

Examples:

- Did the participant feel confident?
- Did the process seem frustrating?
- Would the participant use the interface again?

Usability is not measured with design preference alone. A test should gather evidence from actual performance and from user perceptions.

---

## 7. Representative Users

Usability testing evaluates a product or service with **representative users**.

For example:

- Testing a university library site should involve members of the expected audience, not only other web developers
- Testing a medical application should involve people who understand the clinical context
- Testing a children's service should involve users who match the appropriate age and ability range

Representation is important because a familiar student, librarian, or designer may unconsciously use knowledge that a new visitor does not have.

Participants do not need to represent every person who could ever use a system. One study may focus on a specific subpopulation. Several studies may be needed to cover several populations.

---

## 8. Academic Usability-Test Process

The structured process described in the lecture has several phases:

1. Write a test plan
2. Identify objectives
3. Recruit representative participants
4. Prepare test instruments
5. Conduct testing sessions
6. Record data
7. Analyze results
8. Produce findings and recommendations
9. Revise the design
10. Repeat testing as appropriate

### Test plan and objectives

A test plan states:

- Which users are being studied
- What tasks participants will perform
- What outcomes will be measured
- How sessions will be conducted
- What data will be collected
- How findings will be reported

Example objectives:

- Determine whether participants can complete checkout
- Compare navigation labels
- Identify where participants lose confidence
- Measure time and error rates for common tasks

### Test instruments

A test session may include:

- A pre-session questionnaire
- A consent form
- Task instructions
- Realistic scenarios
- A post-session questionnaire
- An interview or debrief

The pre-session questionnaire may collect general demographic or experience information. The post-session questionnaire may ask for an overall evaluation of the product or website.

---

## 9. Planning Realistic Tasks

Usability tasks should reflect user goals rather than interface features.

A weak task says:

> “Find the search bar.”

A stronger task says:

> “Find a scholarly article about climate change and save it for later.”

Good tasks:

- Reflect real user goals
- Use realistic details
- Do not reveal where a button or link is located
- Can be completed through more than one valid route
- Have clear success criteria
- Avoid specialist knowledge participants would not normally possess

### Example task

> You want to read a movie review before deciding whether to attend a film. Find the review and save it to your account.

This task measures whether participants understand both the navigation and the save feature, but it does not tell them exactly which links to select.

### Standardization

For comparisons between participants, researchers should keep task wording and conditions consistent. A moderator may vary the order of tasks to reduce learning effects, but should not change the essential goal of a task.

---

## 10. Mobile App Usability Case Study

The lecture describes an app intended to help undergraduate researchers find resources while away from a computer.

The scenario was realistic: a student might be waiting for coffee or lunch and have only a phone. The app allows a short search instead of requiring a laptop.

The research team:

- Recruited five participants
- Conducted five in-person sessions
- Used a test instrument containing tasks
- Recorded observations and user comments
- Identified common problems
- Proposed revised wireframes
- Used the findings to guide implementation

### Observed problems

Several problems illustrate how usability testing uncovers mismatched expectations:

#### Too many choices on a single step

In the original design, participants often selected an answer to the first question instead of continuing to consider more appropriate options for later questions.

A revised design might present choices more consistently on a single screen, helping users view and compare them before deciding.

#### Search results

The original results page presented about 13,000 results on a long page. Participants had to scroll extensively. A filtered or paginated results experience could help users navigate the result set.

#### Opening detail pages

Opening a resource in a separate page could make it difficult for participants to return to the list. A clearer pattern might use a pop-up or expandable view, while still providing an obvious way to close it and return.

#### Inconsistent save icon

In the original design, a shopping-cart-style icon meant **save item**, not purchase it. Participants interpreted the icon as a place to buy something.

The revised design discussed in the lecture proposed a more familiar save icon. Participants viewed a file or bookmark-like icon as more likely to mean saving than a backpack or shopping cart.

This is an important example of **mental models**: users expect familiar icons to have familiar meanings.

#### Unclear swipe actions

The app let users:

- Swipe right to keep or save a result
- Swipe left to delete or remove a result

Participants did not consistently discover the swipe behavior. It was not as obvious as an explicit save or remove control.

---

## 11. Mental Models and Consistency

A **mental model** is a user's internal expectation of how a system works.

Mental-model problems occur when the interface meaning differs from the user's expectation:

- A shopping-cart icon usually means purchasing
- A star, bookmark, or file icon often means saving
- Underlined blue text often indicates a hyperlink
- A check mark can indicate approval or completed status
- Familiar symbols should retain familiar meanings

Usability testing can reveal mismatches that the original designer could not anticipate. The designer knows what each icon and action means, but the user does not automatically share that knowledge.

---

## 12. Measuring the Mobile App Test

The lecture emphasizes three outputs:

1. **Effectiveness**
2. **Efficiency**
3. **Satisfaction**

### Efficiency

With task-testing software, researchers can measure:

- Task duration
- Time until a successful action
- Number of steps
- Number of page visits
- Time spent before changing direction

In the example, 10 out of 10 participants completed one task in under 10 seconds. This evidence suggests the interface supported that action efficiently, although a short timing threshold must be interpreted carefully and with enough participants.

### Effectiveness

Effectiveness asks whether users completed the task accurately.

Possible measures include:

- Completed successfully
- Completed with an error
- Abandoned
- Correct item selected
- Wrong item selected
- Help or instructions required

Effectiveness depends on whether the design matches user expectations and whether controls communicate clearly.

### Satisfaction

The lecture obtains satisfaction through post-task or post-session feedback:

- Did the user enjoy the process?
- Did it seem easy or difficult?
- Did the user feel confident?
- Which parts were frustrating?
- Would the user use the app again?

---

## 13. In-Person Usability Labs

In a traditional lab, the participant and research team may occupy separate rooms.

A typical setup includes:

- A participant room
- An observer room
- A one-way or transparent observation window
- A participant workstation
- A moderator
- Recording equipment
- Observer workstations

Researchers observe the participant's:

- Mouse movement
- Screen activity
- Speech
- Facial reactions
- Hesitations
- Errors

### Advantages

- Direct observation
- High control over the environment
- Easy support for some tasks
- Multiple observers can attend
- Screen and session data can be captured precisely

### Limitations

- Facilities are expensive
- Recruiting participants costs time and money
- Travel and incentives may be necessary
- A laboratory environment can feel artificial
- Scheduling is difficult

Usability testing should be chosen only when its benefits justify the cost. Small studies can still provide valuable evidence.

---

## 14. Remote Usability Testing

Remote usability testing is increasingly common.

### Moderated remote testing

A moderator and participant join through an online meeting tool.

The moderator can:

- Explain the purpose
- Share or present screens
- Give tasks
- Ask participants to use think-aloud
- Observe the participant's activity
- Prompt for clarification
- End or restart a task if necessary

The session can be recorded for later analysis.

### Unmoderated remote testing

Participants complete tasks independently with testing software. The system may:

- Present instructions in a pop-up window
- Record the screen
- Record voice or video
- Ask post-task questions
- Capture the time spent on each task

The participant's actions are recorded without a live moderator.

### Advantages of remote testing

- Participants can test from their normal environment
- Travel and facility costs are reduced
- Wider geographic audiences can participate
- Scheduling is often easier
- Sessions can be recorded for later review

### Limitations

- Technical problems can interrupt sessions
- Researchers have less control over environment
- It can be difficult to interpret behavior without direct conversation
- Recording quality and participant consent require planning

---

## 15. Session Recording and Software

Usability-test software may include several components:

- **Recorder:** captures participant screen, camera, audio, or keyboard activity
- **Observer:** lets a moderator or research team view the session and take notes
- **Manager:** organizes recordings, observations, and analysis

Different tools provide these functions under different names, but the basic research needs are the same:

- What did the participant do?
- What did the participant say?
- Where did the participant hesitate?
- Which elements were selected?
- Which errors occurred?
- How long did each stage take?

---

## 16. Heat Maps

An eye-tracking or interaction system can generate a **heat map**.

A heat map summarizes where participants looked or interacted. For example:

- Areas of many fixations appear “hot”
- Areas with little attention appear “cold”
- Mouse or click data can supplement eye-tracking data

A heat map can reveal that users focus on an unexpected part of a homepage or ignore a central navigation element.

Heat maps are useful, but they do not explain the reason for a result by themselves. Researchers still need:

- Task context
- Think-aloud comments
- Interviews
- Observer notes
- Follow-up questions

For example, an unused section may be ignored because of poor placement, low contrast, unclear labeling, or lack of relevance to the task.

---

## 17. Eye-Tracking Data

Eye tracking can produce:

- Gaze location
- Fixation duration
- Scan paths
- Areas of interest
- Time until first fixation
- Heat-map summaries

Researchers can use it to compare homepage redesigns or ask whether an advertisement, navigation item, or warning receives attention.

One study might place eye-tracking equipment on top of a monitor and record a participant while they complete tasks. However, eye-tracking findings can be technically and ethically sensitive:

- The system must be calibrated
- Data can be noisy
- Attention does not always mean understanding or preference
- Participants must be informed that their activity is being recorded

---

## 18. Recording and Consent

Every usability session should plan for informed consent.

At minimum, participants should know:

- Why testing is being conducted
- What activities are being recorded
- Who will see the recordings
- How data will be stored
- Whether their name or identifying details will be removed
- How long data will be retained
- How to stop participation

The research team should follow institutional review requirements and privacy policies when applicable.

---

## 19. From Observations to Recommendations

A usability report should distinguish:

- **Evidence:** what researchers observed
- **Interpretation:** what the evidence suggests
- **Recommendation:** what the design team should change

Example:

| Observation | Interpretation | Recommendation |
|---|---|---|
| Several participants did not notice the save button | The control lacks visual prominence or clear labeling | Move it closer to search results and use a recognizable save icon |
| Participants mistook a cart icon for a purchase control | The icon conflicts with its actual save function | Replace it with a bookmark or save icon |
| Participants scrolled through thousands of results | Results need better filtering or pagination | Add useful facets and visible result counts |
| Some users reopened detail pages unnecessarily | Returning to search results was difficult | Add a clear back control or a pop-up detail view |

Recommendations should be prioritized when possible:

- **Critical:** prevents completion of a task
- **Major:** causes significant delay or frequent error
- **Minor:** creates hesitation or mild frustration
- **Enhancement:** an optional improvement

---

## 20. Revising and Retesting

Usability testing is most valuable when it leads to a change.

A typical cycle is:

```text
Identify users and goals
        ↓
Create a task and prototype
        ↓
Test with representative users
        ↓
Analyze effectiveness, efficiency, and satisfaction
        ↓
Create a revised design
        ↓
Retest
```

Retesting may reveal:

- The revised design solved the original problem
- A new problem replaced the old one
- The change improved one task but harmed another
- Some participants do not understand the revision either

---

## 21. Practical UX-Testing Questions

Before running a test, ask:

1. Who are our target users?
2. What are they trying to accomplish?
3. In what context will they use the product?
4. Which tasks represent their most important goals?
5. What is a successful outcome?
6. Which usability measures are relevant?
7. What needs to be recorded?
8. How will participants be recruited?
9. How will results be summarized?
10. How will findings change the design?

---

## 22. Key Takeaways

- **User experience** covers the complete set of perceptions and interactions associated with a product or service.
- **Usability** is the extent to which specified users can achieve specified goals in a specified context.
- The central measures are **effectiveness, efficiency, and satisfaction**.
- Usability research can happen before or after implementation and should be repeated.
- A test should use **representative users** and **realistic tasks**.
- Common methods include heuristic evaluation, card sorting, use cases, task analysis, and usability testing.
- In-person and remote methods both have strengths and limitations.
- Mental models explain why familiar icons and consistent behavior matter.
- Heat maps and eye tracking can provide useful data, but they do not replace task context and user explanations.
- The final output should be evidence-based findings and prioritized design recommendations.

---

## 23. Review Questions

1. How does the ISO definition of user experience differ from the common phrase “a website is easy to use”?
2. Which UX methods are appropriate before a product is fully built?
3. How do effectiveness, efficiency, and satisfaction differ?
4. Why is a representative participant important?
5. What makes a usability task realistic?
6. How should the shopping-cart icon in the mobile-app case be interpreted by users?
7. What is a mental model?
8. What are the main advantages and disadvantages of a usability lab?
9. How does moderated remote testing differ from unmoderated remote testing?
10. What should a usability report include beyond raw observations?
11. Why should usability findings lead to revisions and retesting?
12. What additional information is needed to interpret a heat map?
