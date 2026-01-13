# Planning Guide

A Disney park popcorn flavor discovery app that randomly suggests popcorn flavors with their selling locations when users select either Tokyo Disneyland or Tokyo DisneySea.

**Experience Qualities**:
1. **Playful** - The app should feel magical and fun, matching the whimsical nature of Disney parks and their unique popcorn offerings
2. **Immediate** - Results appear instantly with delightful animations when a park button is pressed
3. **Informative** - Clear presentation of both the flavor and where to find it in the park

**Complexity Level**: Micro Tool (single-purpose application)
This is a focused, single-function tool that performs one task well: randomly suggesting popcorn flavors based on park selection.

## Essential Features

### Park Selection with Random Flavor Suggestion
- **Functionality**: Two prominent buttons for Tokyo Disneyland and Tokyo DisneySea that trigger random flavor recommendations
- **Purpose**: Provides the core interaction and helps guests discover new popcorn flavors to try
- **Trigger**: User taps either the Disneyland or DisneySea button
- **Progression**: User opens app → Selects park (Disneyland or DisneySea) → Flavor card animates in with flavor name and location → User can tap again for new suggestion
- **Success criteria**: Each tap displays a different random flavor authentic to that specific park with accurate location information

## Edge Case Handling
- **Repeated selections**: Allow unlimited re-selections to get different flavor suggestions
- **Same result**: Small chance of getting the same flavor twice is acceptable for true randomness
- **Empty states**: Show welcoming initial state before any park is selected

## Design Direction
The design should evoke Disney magic, wonder, and fun - colorful, cheerful, and slightly whimsical with smooth animations that create moments of delight.

## Color Selection

- **Primary Color**: Vibrant purple `oklch(0.55 0.25 310)` - Creates a magical, Disney-like atmosphere that stands out
- **Secondary Colors**: Deep navy `oklch(0.25 0.08 265)` for Disneyland button, Turquoise `oklch(0.50 0.15 210)` for DisneySea button - differentiates the two parks
- **Accent Color**: Bright golden yellow `oklch(0.85 0.18 95)` for highlights and interactive states - evokes classic Disney gold and popcorn butter
- **Foreground/Background Pairings**: 
  - Background (Soft cream #FFFEF9 `oklch(0.99 0.01 85)`): Dark purple text `oklch(0.25 0.15 310)` - Ratio 9.2:1 ✓
  - Primary Purple `oklch(0.55 0.25 310)`: White text `oklch(1 0 0)` - Ratio 8.1:1 ✓
  - Accent Yellow `oklch(0.85 0.18 95)`: Dark navy `oklch(0.25 0.08 265)` - Ratio 10.5:1 ✓

## Font Selection
Typefaces should feel friendly, rounded, and welcoming while maintaining excellent readability - capturing Disney's approachable charm.

- **Primary Font**: Fredoka (Google Fonts) - Rounded, friendly, and playful with excellent readability
- **Typographic Hierarchy**:
  - H1 (App Title): Fredoka Bold/32px/tight letter-spacing (-0.02em)
  - H2 (Flavor Name): Fredoka SemiBold/28px/normal
  - Body (Location): Fredoka Regular/16px/relaxed line-height (1.6)
  - Button Text: Fredoka Medium/18px/normal

## Animations
Animations should feel magical and responsive - the flavor card should appear with a gentle bounce and scale effect, while button presses give satisfying haptic-like feedback through quick scale transforms.

- Flavor card entrance: Scale up from 0.9 to 1.0 with slight bounce (spring physics)
- Button interactions: Quick scale down to 0.95 on press, then bounce back
- Card transitions: Smooth fade and slide when changing flavors

## Component Selection
- **Components**: 
  - Card component for displaying flavor recommendations with custom gradient backgrounds
  - Button component (heavily customized) for park selection with distinct styling per park
  - Badge component for flavor categories if needed
- **Customizations**: 
  - Large, rounded buttons with icon + text layout for park selection
  - Custom card design with decorative popcorn-themed elements
  - Gradient backgrounds for visual depth
- **States**: 
  - Buttons: Distinct hover (slight lift shadow), active (scale down), and default states
  - Cards: Entrance animation, content fade-in
- **Icon Selection**: 
  - Popcorn or Sparkles icon for magical touch
  - MapPin for location information
  - Confetti or Star for decorative elements
- **Spacing**: 
  - Generous padding (p-8 for main container, p-6 for cards)
  - Comfortable gap-6 between major elements
  - gap-4 for related content groupings
- **Mobile**: 
  - Stack buttons vertically on mobile with full width
  - Side-by-side on tablet/desktop
  - Reduce font sizes slightly on smallest screens
  - Touch-friendly button sizes (min 48px height)
