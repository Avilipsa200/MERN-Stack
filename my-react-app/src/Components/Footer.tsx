export function Footer() {
  return (
    <footer>
      <p>&copy; 2024 My React App. All rights reserved.</p>
    </footer>
  );
}

// Here we use named export It means:-A named export allows you to export multiple values from a file, and they must be imported using the same names in the importing file.
// import {footer as MyFooter} from "./Footer"; -IS this possible? Yes, because we are using named export. We can import it with any name we want but we have to use the same name as exported in the file.

// import About, { Header, Footer } from "./Components"; -This is possible because we are using named export. We can import it with any name we want but we have to use the same name as exported in the file.