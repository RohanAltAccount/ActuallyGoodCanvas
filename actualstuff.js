window.addEventListener('load', () => {
    const header = document.querySelector('header');
    if (header) {
        header.innerText = 'Actually Good Canvas';
        header.style.backgroundColor = '#d64e4eff';
        header.style.color = '#000000ff';
    }


    console.log('Actually Good Canvas extension loaded');
});