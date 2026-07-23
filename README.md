# SauceDemo_Automation_Practice

## Project Overview
This project demonstrates **Playwright test automation** using the **Page Object Model (POM)** design pattern.  
We are testing the [SauceDemo](https://www.saucedemo.com/) application with three main scenarios:

- **Login Test** – Sign in with valid credentials (`standard_user` / `secret_sauce`).
- **Products Add & Removed Test** – Select multiple products (first N = 4 items) and then Removed.
- **Cart Test** – Select multiple products (first N = 4 items) and verify they are added to the cart and then Removed from Cart.  

---

## 🔹 Test Scenarios

### Login Test
1. Navigate to [https://www.saucedemo.com/](https://www.saucedemo.com/)  
2. Enter username: `standard_user`  
3. Enter password: `secret_sauce`  
4. Verify successful login by checking product list visibility.
5. Verify successful LogOut.

### Products Add & Removed Test (Multiple Products)
1. Login with valid credentials.  
2. Select first **N products** using a loop (`nth(index)`).
3. Removed first **N products** using a loop (`nth(index)`).
4. Verify successful LogOut.

### Cart Test (Multiple Products)
1. Login with valid credentials.  
2. Select first **N products** using a loop (`nth(index)`).  
3. Navigate to cart.
4. Verify cart contains **N items**.
5. Removed from Cart.
6. Verify successful LogOut.

---

## Page Object Model (POM) Layers
- **Pages Layer** → Encapsulates UI elements and actions (`LoginLogOutPage`, `ProductsPage`, `CartPage`).  
- **Tests Layer** → Contains actual test cases (`loginLogOut.test.ts`, `cart.test.ts`, `productsAddRemove.test.ts`).  
- **Utils Layer** → Stores reusable configs like credentials (`testUtils.ts`).  

---

## Benefits of This Framework
- Clean separation of concerns (Pages vs Tests).  
- Easy to extend for new test cases.  
- Scalable for larger projects.

