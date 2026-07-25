const menu = document.querySelector("#mobile-menu");

const menuLinks = document.querySelector(".navbar_menu");



if(menu){

    menu.addEventListener("click", function(){

        menuLinks.classList.toggle("active");

    });

}

const contactForm = document.querySelector("#contact-form");


if(contactForm){


    contactForm.addEventListener("submit", function(event){


        event.preventDefault();



        let name = document.querySelector("#name").value;

        let email = document.querySelector("#email").value;

        let subject = document.querySelector("#subject").value;

        let message = document.querySelector("#message").value;


        let formMessage = document.querySelector("#form-message");




        if(
            name === "" ||
            email === "" ||
            subject === "" ||
            message === ""
        ){


            formMessage.style.color = "red";

            formMessage.textContent =
            "Please fill in all required fields.";


        }

        else{


            formMessage.style.color = "green";

            formMessage.textContent =
            "Your message has been sent successfully!";


            contactForm.reset();


        }



    });


}
``
