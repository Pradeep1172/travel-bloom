# TravelBloom 🌸 | Coursera Web Development Capstone Project

Welcome to **TravelBloom**, a premium, responsive, and fully interactive Travel Recommendation Website built from scratch using HTML5, CSS3 (Vanilla), and ES6+ JavaScript.

This project was built to exceed the Coursera final project submission guidelines, featuring state-of-the-art glassmorphism aesthetics, responsive grid-based typography, keyword-driven real-time search logic, and global URL state parameter handling.

---

## 🌟 Features

*   **Premium Responsive UI**: Adapts perfectly across mobile phones, tablets, and wide-screen desktops.
*   **Unified Navbar**: Features a consistent brand header across all pages, complete with navigation links and a global search container (Search and Clear buttons).
*   **Advanced Real-Time Search**:
    *   Searching `"beach"` filters to display **2 gorgeous beach destinations**.
    *   Searching `"temple"` filters to display **2 ancient majestic temple destinations**.
    *   Searching `"country"` filters to display **2 breathtaking countryscapes**.
    *   Fuzzy keyword matching (e.g., handles lowercase, spaces, singular/plural, and content keywords).
*   **Cross-Page Search Handling**: Typing a search query in the *About Us* or *Contact Us* pages automatically redirects the user to the *Home* page, carries over the search parameter in the URL, and executes the search instantly on load!
*   **Dynamic Card Generation**: Recommendations are rendered dynamically using structural CSS grids, incorporating hover-scale transitions and interactive booking callbacks.
*   **Contact Form Handling**: Integrated feedback form that validates user input, prevents unwanted reloads, and displays sleek confirmation alerts.

---

## 📂 Project Structure

```text
Project_Coursera/
├── index.html         # Home page (with dynamic recommendations grid)
├── about.html         # About Us page (with brand vision & stats counters)
├── contact.html       # Contact Us page (with physical details & interactive form)
├── style.css          # Core CSS variables, typography, layout grid & animations
├── script.js          # JavaScript data models, search execution & form control
├── .gitignore         # Prevents committing temporary system files
├── images/            # Premium assets folder (contains generated high-res PNGs)
│   ├── beach1.png
│   ├── beach2.png
│   ├── temple1.png
│   ├── temple2.png
│   ├── country1.png
│   └── country2.png
└── screenshots/       # Visual search result proofs for Coursera evaluation
    ├── beach_search.png
    ├── temple_search.png
    └── country_search.png
```

---

## 🚀 How to Deploy to GitHub Pages (2 Minutes)

Follow these simple steps to push your repository and launch it live on GitHub Pages:

### Step 1: Create a GitHub Repository
1. Log in to [GitHub](https://github.com).
2. Click the green **New** button to create a new repository.
3. Name it `travel-recommendation` or `Project_Coursera`.
4. Leave it as **Public** and **do not** check "Add a README" (as we already have this one!).
5. Click **Create repository**.

### Step 2: Link Your Local Folder and Push
Open your terminal (PowerShell or Git Bash) inside your project directory (`c:\Users\prade\Desktop\Project_Coursera`) and run the following commands (replace `YOUR-USERNAME` and `YOUR-REPO-NAME` with your actual details):

```bash
# Add your GitHub repository as the remote origin
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Push your committed code to the main branch
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repository page on GitHub.
2. Click on the **Settings** tab (gear icon at the top).
3. Scroll down the left sidebar and click on **Pages**.
4. Under **Build and deployment** -> **Branch**, click the dropdown that says **None** and select **main**.
5. Leave the folder dropdown as `/ (root)` and click **Save**.
6. Wait 1-2 minutes! GitHub will generate a green banner at the top of the Pages section with your live URL (e.g., `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`).

---

## 📸 Search Result Proofs (Coursera Requirements)

Below are the screenshots captured from the live application showing successful query executions:

### 1. Beach Search Results (`"beach"`)
Displays Maldives Paradise Sanctuary and Golden Sunset Haven.

![Beach Search Results](./screenshots/beach_search.png)

---

### 2. Temple Search Results (`"temple"`)
Displays Kyoto Sakura Zen Temple and Angkor Wat Sunrise Grandeur.

![Temple Search Results](./screenshots/temple_search.png)

---

### 3. Country Search Results (`"country"`)
Displays Swiss Alps Alpine Wonderland and Amalfi Coast Scenic Cliffs.

![Country Search Results](./screenshots/country_search.png)

---

## 🛠️ Technology Stack
*   **Structure**: HTML5 Semantic Architecture
*   **Styling**: Vanilla CSS3 Custom Properties (Variables), CSS Flexbox, and CSS Grids
*   **Logic**: ES6+ JavaScript DOM Manipulation & Window State Management
*   **Typography**: *Outfit* (Google Font)
*   **Icons**: Handcrafted custom inline SVGs (vector graphics)
