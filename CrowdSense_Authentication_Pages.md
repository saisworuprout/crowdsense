CrowdSense Authentication Pages
Design Document
1. Overview
This document defines the UI and layout for the authentication system of the CrowdSense platform.
The authentication experience includes two pages:
/sign-in
/sign-up
The design follows a modern split-screen layout commonly used in travel and SaaS applications.
The objective is to:
* Provide a clean onboarding experience
* Encourage fast login using social providers
* Maintain visual consistency with the CrowdSense design system
Authentication is powered by Clerk.

2. Page Layout
The authentication pages use a two-column split layout.
Desktop Layout
-------------------------------------------------
|                                               |
|   LEFT COLUMN          RIGHT COLUMN           |
|                                               |
|   Login / Signup UI    Travel Image           |
|                                               |
-------------------------------------------------
Column Ratio
Left column: 50%
Right column: 50%
Height
min-height: 100vh

3. Left Column (Authentication Panel)
The left column contains the interactive login interface.
Layout
Centered vertically and horizontally.
display: flex
align-items: center
justify-content: center
flex-direction: column
Maximum width of content:
420px

4. Components in Left Column
4.1 Logo
Top element.
CrowdSense logo
Size
48px
Spacing below:
24px

4.2 Heading
Sign In Page
Welcome back to CrowdSense
Sign Up Page
Create your CrowdSense account
Typography
font-size: 28px
font-weight: 600
color: #111111
text-align: center
Spacing below
16px

4.3 Subtitle
Optional small text under heading.
Example:
Plan your perfect Patna trip in minutes.
Style
font-size: 14px
color: #6B7280
text-align: center
Spacing below
24px

5. Authentication Methods
Authentication is handled by Clerk components.
Use the following components:
<SignIn />
<SignUp />
Providers enabled:
Google
Email
Apple (optional)
Buttons layout:
Google Login
Apple Login
Email Login
Spacing between buttons
12px
Button style
height: 44px
border-radius: 10px
font-weight: 500

6. Terms and Privacy
Small text under login buttons.
Example:
By continuing, you agree to CrowdSense's Terms of Service and Privacy Policy.
Typography
font-size: 12px
color: #6B7280
text-align: center

7. Bottom Links
Sign In Page
Don't have an account? Sign up
Sign Up Page
Already have an account? Sign in
Links should navigate to:
/sign-up
/sign-in
Spacing from buttons
24px

8. Right Column (Hero Image)
The right column contains a full-height travel image.
Purpose:
* Inspire travel
* Improve visual appeal
* Reinforce brand identity

Image Properties
width: 100%
height: 100%
object-fit: cover
Example images:
* people traveling
* hiking
* sunset beach
* travel groups

Optional Overlay
Add slight overlay for readability.
background: linear-gradient(transparent, rgba(0,0,0,0.15))

9. Responsive Behavior
Tablet
image width reduced
auth panel centered
Mobile Layout
Stack vertically.
-----------------
Login Form
-----------------
Image
-----------------
Grid change
grid-cols-1 md:grid-cols-2

10. File Structure
app/
 ? sign-in/
 ?   ? page.tsx
 ? sign-up/
 ?   ? page.tsx
Shared layout component:
components/auth-layout.tsx
Structure example:
AuthLayout
 ? LeftPanel
 ? RightImage

11. Example Layout Implementation
Structure:
<AuthLayout>
   <SignIn />
</AuthLayout>
or
<AuthLayout>
   <SignUp />
</AuthLayout>

12. Colors
Use the CrowdSense design system.
Primary text
#111111
Secondary text
#6B7280
Background
#FFFFFF
Button color
#000000
Button text
#FFFFFF

13. Animation
Small hover animations.
Buttons
scale: 1.02
transition: 150ms
Page load
fade-in

14. Accessibility
Ensure:
* keyboard navigation
* visible focus states
* alt text for images

15. UX Goals
The authentication experience should be:
Fast
Minimal
Friendly
Secure
Travel-themed
Users should be able to sign in within 10 seconds.

16. Future Improvements
Possible enhancements:
background video hero
dynamic travel images
location-based images

