// Prevent right-click context menu
document.addEventListener(
  "contextmenu",
  function (e) {
    e.preventDefault();
    return false;
  },
  false
);

// Disable keyboard shortcuts
document.addEventListener("keydown", function (e) {
  // Disable Ctrl+C (Copy)
  if (e.ctrlKey && e.key === "c") {
    e.preventDefault();
    return false;
  }

  // Disable Ctrl+U (View Source)
  if (e.ctrlKey && e.key === "u") {
    e.preventDefault();
    return false;
  }

  // Disable Ctrl+Shift+I or F12 (Developer Tools)
  if ((e.ctrlKey && e.shiftKey && e.key === "i") || e.key === "F12") {
    e.preventDefault();
    return false;
  }

  // Disable Ctrl+Shift+C (Inspect Element)
  if (e.ctrlKey && e.shiftKey && e.key === "c") {
    e.preventDefault();
    return false;
  }

  // Disable Ctrl+S (Save Page)
  if (e.ctrlKey && e.key === "s") {
    e.preventDefault();
    return false;
  }
function applyCopyProtection() {
  const paymentDetailsSection = document.getElementById("payment-details");

  document.addEventListener(
    "contextmenu",
    function (e) {
      if (!paymentDetailsSection.contains(e.target)) {
        e.preventDefault();
      }
    },
    false
  );

  document.addEventListener("keydown", function (e) {
    if (!paymentDetailsSection.contains(e.target)) {
      // Disable Ctrl+C (Copy)
      if (e.ctrlKey && e.key === "c") {
        e.preventDefault();
        return false;
      }

      // Disable Ctrl+U (View Source)
      if (e.ctrlKey && e.key === "u") {
        e.preventDefault();
        return false;
      }

      // Disable Ctrl+Shift+I or F12 (Developer Tools)
      if ((e.ctrlKey && e.shiftKey && e.key === "i") || e.key === "F12") {
        e.preventDefault();
        return false;
      }

      // Disable Ctrl+Shift+C (Inspect Element)
      if (e.ctrlKey && e.shiftKey && e.key === "c") {
        e.preventDefault();
        return false;
      }

      // Disable Ctrl+S (Save Page)
      if (e.ctrlKey && e.key === "s") {
        e.preventDefault();
        return false;
      }
    }
  });

  document.addEventListener("selectstart", function (e) {
    if (!paymentDetailsSection.contains(e.target)) {
      e.preventDefault();
    }
  });

  document.addEventListener("copy", function (e) {
    if (!paymentDetailsSection.contains(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      alert("Copying content is not allowed on this website.");
    }
  });
}

// Apply protection after the document has loaded
document.addEventListener("DOMContentLoaded", applyCopyProtection);});

// Disable text selection
document.addEventListener("selectstart", function (e) {
  e.preventDefault();
  return false;
});

// Optional: Display a warning message when someone tries to copy
document.addEventListener("copy", function (e) {
  e.preventDefault();
  e.stopPropagation();
  alert("Copying content is not allowed on this website.");
  return false;
});
