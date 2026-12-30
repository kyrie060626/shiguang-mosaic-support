const frame = document.querySelector('.compare');
const slider = frame.querySelector('input');
const update = () => {
  frame.style.setProperty('--cut', slider.value + '%');
  slider.setAttribute('aria-valuetext', slider.value + '%');
};
slider.addEventListener('input', update);
slider.hidden = false;
update();
