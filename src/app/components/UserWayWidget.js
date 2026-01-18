"use client"
import { useEffect } from "react";

const UserWayWidget = () => {
  useEffect(() => {
    // 1. Prevent duplicate script injection
    if (document.getElementById("userway-script")) return;

    // 2. Initialize Script
    const script = document.createElement("script");
    script.id = "userway-script";
    script.src = "https://cdn.userway.org/widget.js";
    
    // 3. Configuration
    script.setAttribute("data-account", "MvZkYuHdWy");
    script.setAttribute("data-color", "#008000"); 
    script.setAttribute("data-secondary-color", "#d32f2f"); 
    script.setAttribute("data-button-color", "#ffffff"); 
    script.setAttribute("data-text-color", "#1a1a1a"); 
    script.setAttribute("data-position", "custom"); // Important: Tells UserWay we will set styles manually
    script.async = true;
    document.body.appendChild(script);

    // 4. Position Logic (UPDATED FOR BOTTOM RIGHT)
    const updateWidgetPosition = () => {
      const userWayIcon = document.querySelector("#userwayAccessibilityIcon");
      if (!userWayIcon) return;

      // Apply Fixed Styles
      userWayIcon.style.position = "fixed";
      userWayIcon.style.zIndex = "1050"; 
      
      // Reset Left/Top to ensure no conflicts
      userWayIcon.style.left = "auto";
      userWayIcon.style.top = "auto";

      // SET TO BOTTOM RIGHT
      userWayIcon.style.bottom = "20px";
      userWayIcon.style.right = "20px"; 
      
      // Mobile Adjustment (Optional: moves it slightly inwards on small screens)
      if (window.innerWidth < 768) {
         userWayIcon.style.right = "10px";
         userWayIcon.style.bottom = "10px";
      }
      
      // Visibility
      userWayIcon.style.opacity = "1";
      userWayIcon.style.visibility = "visible";
    };

    // 5. Check repeatedly until widget loads
    const interval = setInterval(() => {
      const userWayIcon = document.querySelector("#userwayAccessibilityIcon");
      if (userWayIcon) {
        updateWidgetPosition();
      }
    }, 1000);

    // Listen for resize to adjust mobile/desktop spacing if needed
    window.addEventListener("resize", updateWidgetPosition);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", updateWidgetPosition);
    };
  }, []);

  return null;
};

export default UserWayWidget;