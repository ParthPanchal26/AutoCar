/* Small screen navmenu pop-up */

const hamburger_icon = document.getElementById('hamburger-icon');
const sm_nav_list_hide_block = document.getElementById('sm-nav-list-hide-block');
const sm_nav_list = document.getElementById('sm-nav-list');

function ToggleHideNavList() {
    sm_nav_list_hide_block.classList.toggle('hide');
    sm_nav_list.classList.toggle('hide');
}

hamburger_icon.addEventListener('click', () => ToggleHideNavList());
sm_nav_list_hide_block.addEventListener('click', () => ToggleHideNavList());
sm_nav_list.addEventListener('click', () => ToggleHideNavList())