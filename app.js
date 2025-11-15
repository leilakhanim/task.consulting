let products = [
    {
        id: 1,
        title: "Basic",
        description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, obcaecati architecto! Eveniet ipsum amet, porro sed cumque deserunt natus id molestias minus, fuga blanditiis molestiae? Consectetur enim soluta in facere!",
        price: 100,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROwuwqdhgP3GH5sKCfHJvIWB5AlOJt6Gf7Xw&s"
    },

    {
        id: 2,
        title: "Professional",
        description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, obcaecati architecto! Eveniet ipsum amet, porro sed cumque deserunt natus id molestias minus, fuga blanditiis molestiae? Consectetur enim soluta in facere!.",
        price: 5000,
        image: "https://pbs.twimg.com/media/GnNPojQXAAEqwgB.jpg"

    },

    {
        id: 3,
        title: "Premium",
        description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, obcaecati architecto! Eveniet ipsum amet, porro sed cumque deserunt natus id molestias minus, fuga blanditiis molestiae? Consectetur enim soluta in facere!",
        price: 500,
        image: "https://media.licdn.com/dms/image/v2/C4E0BAQG1KLGJBQH9zQ/company-logo_200_200/company-logo_200_200/0/1630584327949/premium_consulting_corp__logo?e=2147483647&v=beta&t=_tmL4IQuctQC9vL-kJz_kGxYuKAMOMGnHTqt_IvUoGU"
        
    },
];

let productsBody = document.getElementById("products")
for (let i = 0; i < products.length; i++) {
    productsBody.innerHTML += `
 <div class = "col-lg-4 p-10">
                <img src="${products[i].image}" alt="basic" class ="imge">
                <h4>${products[i].price} $</h4>
                <h3>${products[i].title}</h3>
                <p>${products[i].description}</p>
            </div>

  `
}

