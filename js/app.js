const profileImage = document.getElementById("profileImage");

const image1 = "images/images (2).webp";
const image2 = "images/713.vresize.350.350.medium.1.webp";

let showFirst = true;

profileImage.addEventListener("click", () => {
    if (showFirst) {
        profileImage.src = image2;
    } else {
        profileImage.src = image1;
    }
    showFirst = !showFirst;
});



