
    const products = document.querySelectorAll(".card");
    const totalDisplay = document.querySelector(".total");

    // Calculate and update the  total
    const updateTotalPrice = () => {
        let sum = 0;
        const currentProducts = document.querySelectorAll(".card");
        
        currentProducts.forEach(product => {
            // Get unit price: convert "100 $" string to number 100
            const unitPrice = parseInt(product.querySelector(".unit-price").innerText);
            // Get quantity from the span
            const quantity = parseInt(product.querySelector(".quantity").innerText);
            
            sum += unitPrice * quantity;
        });
        
        // Update the total display
        totalDisplay.innerText = `${sum} $`;
    };

    //  Add Event Listeners to each product
    products.forEach(product => {
        const plusBtn = product.querySelector(".fa-plus-circle");
        const minusBtn = product.querySelector(".fa-minus-circle");
        const deleteBtn = product.querySelector(".fa-trash-alt");
        const likeBtn = product.querySelector(".fa-heart");
        const quantitySpan = product.querySelector(".quantity");

        // Increment Quantity
        plusBtn.addEventListener("click", () => {
            quantitySpan.innerText = parseInt(quantitySpan.innerText) + 1;
            updateTotalPrice();
        });

        // Decrement Quantity
        minusBtn.addEventListener("click", () => {
            let currentQty = parseInt(quantitySpan.innerText);
            if (currentQty > 0) {
                quantitySpan.innerText = currentQty - 1;
                updateTotalPrice();
            }
        });

        // Delete Product
        deleteBtn.addEventListener("click", () => {
          
            product.closest(".card-body").remove();
            updateTotalPrice();
        });

        // Like Button
        likeBtn.addEventListener("click", () => {
            likeBtn.classList.toggle("text-danger"); 
        });
    });
