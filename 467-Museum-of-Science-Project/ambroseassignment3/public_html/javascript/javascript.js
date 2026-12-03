const time = new Date();
document.getElementById("showDate").innerHTML = time.toLocaleDateString('en-US');

const websites = [
    'https://www.mos.org/visit/exhibits/mathematica',
    'https://www.mos.org/visit/exhibits/engineering-design-workshop-powered-mathworks',
    'https://www.mos.org/visit/exhibits/live-animal-care-center',
    'https://www.mos.org/visit/exhibits/art-illusion',
    'https://www.mos.org/visit/exhibits/transportation'
];

function updateText() {
    const randomNumber = Math.floor(Math.random() * 5);
    const siteNew = websites[randomNumber];
    window.open(siteNew);
};