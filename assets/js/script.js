const navigation = document.querySelector("#primary-navigation");
const navigationToggle = document.querySelector(".nav-toggle");

if (navigation && navigationToggle) {
  const mobileNavigation = window.matchMedia("(max-width: 48rem)");

  const closeNavigation= ({returnFocus=false}={}) =>{
    navigation.hidden=true;
    navigationToggle.setAttribute("aria-expanded","false");
    navigationToggle.setAttribute("aria-label","Open navigation");
    if(returnFocus){
      window.requestAnimationFrame(() => navigationToggle.focus({preventScroll : true}));
    }
  }

  const syncNavigation = () => { 
    const isMobile = mobileNavigation.matches;
    navigationToggle.hidden = !isMobile;
    navigation.hidden = isMobile;
    navigationToggle.setAttribute("aria-expanded", String(!isMobile));
    navigationToggle.setAttribute("aria-label", isMobile ? "Open navigation" : "Main navigation");
  };

  navigationToggle.addEventListener("click", () => {
    const isExpanded = navigationToggle.getAttribute("aria-expanded") === "true";
    navigation.hidden = isExpanded;
    navigationToggle.setAttribute("aria-expanded", String(!isExpanded));
    navigationToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  });

  navigation.addEventListener("click", (event) => {
    if (!mobileNavigation.matches || !(event.target instanceof Element)) {
      return;
    }

    if (event.target.closest("a")) {
     closeNavigation({returnFocus: true});
    }
  });

  mobileNavigation.addEventListener("change", syncNavigation);
  syncNavigation();
}
