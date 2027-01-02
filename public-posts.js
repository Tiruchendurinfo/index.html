
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getFirestore,
  collection,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCYc3U7g40fQLXhN7NMQXNy9EAX12n-Bk",
  authDomain: "tiruchendur-info.firebaseapp.com",
  projectId: "tiruchendur-info",
  storageBucket: "tiruchendur-info.firebasestorage.app",
  messagingSenderId: "273614523346",
  appId: "1:273614523346:web:2b5341da6fccf864df560b"
};

// Firebase Initialize
const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

const db = getFirestore(app);

// Posts Container
const container = document.getElementById("publicPosts");

if (container) {

  const pageKey = container.dataset.page;

  // Homepage Show All State
  let showAllPosts = false;

  const adminPostsMoreWrap =
    document.getElementById("adminPostsMoreWrap");

  const adminPostsShowAll =
    document.getElementById("adminPostsShowAll");

  // Basic styling
  const style = document.createElement("style");

  style.textContent = `
    .public-post-card {
      background: #fff;
      border: 1px solid #eadfce;
      border-radius: 12px;
      padding: 16px;
      margin: 12px 0;
      box-shadow: 0 2px 8px #0000000d;
    }

    .public-post-card h3 {
      color: #76283a;
      margin-top: 0;
    }

    .public-post-card img {
      width: 100%;
      max-height: 260px;
      object-fit: cover;
      border-radius: 8px;
      margin-bottom: 10px;
    }

    .public-post-meta {
      color: #777;
      font-size: 13px;
    }

    .public-post-body {
      white-space: pre-wrap;
      line-height: 1.7;
    }
  `;

  document.head.appendChild(style);

  // Create post card safely
  function createPostCard(post) {

    const card = document.createElement("article");
    card.className = "public-post-card";

    if (post.imageUrl) {
      try {
        const imageURL = new URL(post.imageUrl);

        if (["https:", "http:"].includes(imageURL.protocol)) {
          const img = document.createElement("img");
          img.src = imageURL.href;
          img.alt = post.titleTa || "Tiruchendur Info Post";
          img.loading = "lazy";
          card.appendChild(img);
        }
      } catch (error) {
        // Invalid image URL will be ignored
      }
    }

    const title = document.createElement("h3");
    title.textContent = post.titleTa || post.titleEn || "";
    card.appendChild(title);

    if (post.titleEn) {
      const englishTitle = document.createElement("p");
      englishTitle.textContent = post.titleEn;
      card.appendChild(englishTitle);
    }

    const meta = document.createElement("p");
    meta.className = "public-post-meta";
    meta.textContent = post.category || "General";
    card.appendChild(meta);

    if (post.bodyTa) {
      const tamilBody = document.createElement("p");
      tamilBody.className = "public-post-body";
      tamilBody.textContent = post.bodyTa;
      card.appendChild(tamilBody);
    }

    if (post.bodyEn) {
      const englishBody = document.createElement("p");
      englishBody.className = "public-post-body";
      englishBody.textContent = post.bodyEn;
      card.appendChild(englishBody);
    }

    return card;
  }

  // Render posts
  function renderPosts(posts) {

    container.replaceChildren();

    if (posts.length === 0) {

      const empty = document.createElement("p");
      empty.textContent = "இப்போதைக்கு புதிய பதிவுகள் இல்லை.";
      container.appendChild(empty);

      if (adminPostsMoreWrap) {
        adminPostsMoreWrap.style.display = "none";
      }

      return;
    }

    // Homepage: Initially show only 6 posts
    const visiblePosts =
      pageKey === "home" && !showAllPosts
        ? posts.slice(0, 6)
        : posts;

    visiblePosts.forEach((post) => {
      container.appendChild(createPostCard(post));
    });

    // Show All button only when more than 6 homepage posts exist
    if (pageKey === "home" && adminPostsMoreWrap) {

      adminPostsMoreWrap.style.display =
        posts.length > 6 ? "block" : "none";

    }

    if (pageKey === "home" && adminPostsShowAll) {

      adminPostsShowAll.textContent =
        showAllPosts ? "Show Less" : "Show All";

    }

  }

  // Load published posts
  async function loadPublicPosts() {

    container.textContent = "பதிவுகள் ஏற்றப்படுகின்றன...";

    try {

      const postsQuery = query(
        collection(db, "posts"),
        where("status", "==", "published")
      );

      const snapshot = await getDocs(postsQuery);

      const posts = [];

      snapshot.forEach((document) => {

        const post = document.data();

        // Homepage filtering
        if (pageKey === "home") {

          if (post.showOnHome === true) {
            posts.push(post);
          }

        } else {

          // Service page filtering
          if (
            Array.isArray(post.targetPages) &&
            post.targetPages.includes(pageKey)
          ) {
            posts.push(post);
          }

        }

      });

      // Latest posts first
      posts.sort((a, b) => {
        return (
          (b.createdAt?.seconds || 0) -
          (a.createdAt?.seconds || 0)
        );
      });

      // Save homepage posts for Show All / Show Less
      if (pageKey === "home") {
        window.homePublishedPosts = posts;
      }

      renderPosts(posts);

    } catch (error) {

      console.error("Public Posts Error:", error);

      container.textContent =
        "பதிவுகளை ஏற்ற முடியவில்லை. சிறிது நேரம் கழித்து முயற்சிக்கவும்.";

      if (adminPostsMoreWrap) {
        adminPostsMoreWrap.style.display = "none";
      }

    }

  }

  // Homepage Show All / Show Less button
  if (pageKey === "home" && adminPostsShowAll) {

    adminPostsShowAll.addEventListener("click", () => {

      showAllPosts = !showAllPosts;

      renderPosts(window.homePublishedPosts || []);

    });

  }

  loadPublicPosts();

}

