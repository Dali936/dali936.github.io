// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Research publications by Da Li on human reconstruction and 3D point cloud analysis.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "blogs-what-if-we-solved-simulation-first",
          title: 'What If We Solved Simulation First?',
          description: "How large language models could turn centuries of scientific knowledge into training experience for robots.",
          section: "Blogs",handler: () => {
              window.location.href = "/blogs/solve-sim-first/";
            },},{id: "news-our-paper-skel-cf-coarse-to-fine-biomechanical-skeleton-and-surface-mesh-recovery-has-been-accepted-to-eccv-2026",
          title: '🎉 Our paper SKEL-CF: Coarse-to-Fine Biomechanical Skeleton and Surface Mesh Recovery has been...',
          description: "",
          section: "News",},{id: "news-our-paper-point-selection-fine-tuning-framework-for-robust-point-cloud-classification-has-been-accepted-to-prcv-2026",
          title: '🎉 Our paper Point-Selection Fine-Tuning Framework for Robust Point Cloud Classification has been...',
          description: "",
          section: "News",},{id: "news-our-paper-movelo-world-grounded-human-motion-recovery-with-feedback-from-conditional-velocity-field-is-now-on-arxiv-explore-the-interactive-4d-reconstructions-on-the-project-page",
          title: '🎉 Our paper MoVelo: World-Grounded Human Motion Recovery with Feedback from Conditional Velocity...',
          description: "",
          section: "News",},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Da-Li-CV.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6C%69%39%34%34%31%30%34%34%33%39@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Dali936", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=SA22teIAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
