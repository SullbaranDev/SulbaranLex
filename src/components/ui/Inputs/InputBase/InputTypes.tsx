import { InputBase, type InputBaseProps } from "./InputBase";

// Email
export const InputEmail = (props: InputBaseProps) => (
  <InputBase type="email" autoComplete="email" {...props} />
);

// Password
export const InputPassword = (props: InputBaseProps) => (
  <InputBase type="password" autoComplete="current-password" showPasswordToggle {...props} />
);

// Number
export const InputNumber = (props: InputBaseProps) => (
  <InputBase type="number" {...props} />
);

// Username (solo letras y números)
const usernameRegex = /^[a-zA-Z0-9]*$/;
export const InputUsername = (props: InputBaseProps) => (
  <InputBase
    type="text"
    autoComplete="username"
    invalidCharsRegex={usernameRegex}
    invalidCharsMessage="No se permiten caracteres especiales en el usuario"
    {...props}
  />
);

// InputLoginUserOrEmail.tsx

export const InputLoginUserOrEmail = (props: InputBaseProps) => (
  <InputBase type="text" autoComplete="username" {...props} />
);

// FirstName (solo letras)
const nameRegex = /^[a-zA-Z]*$/;
export const InputFirstName = (props: InputBaseProps) => (
  <InputBase
    type="text"
    autoComplete="given-name"
    invalidCharsRegex={nameRegex}
    invalidCharsMessage="No se permiten caracteres especiales ni números en el nombre"
    {...props}
  />
);

// MiddleName
export const InputMiddleName = (props: InputBaseProps) => (
  <InputBase
    type="text"
    autoComplete="additional-name"
    invalidCharsRegex={nameRegex}
    invalidCharsMessage="No se permiten caracteres especiales ni números en el segundo nombre"
    {...props}
  />
);

// LastName (solo letras)
export const InputLastName = (props: InputBaseProps) => (
  <InputBase
    type="text"
    autoComplete="family-name"
    invalidCharsRegex={nameRegex}
    invalidCharsMessage="No se permiten caracteres especiales ni números en el apellido"
    {...props}
  />
);


export const InputSecondLastName = (props: InputBaseProps) => (
  <InputBase
    type="text"
    autoComplete="additional-name"
    invalidCharsRegex={nameRegex}
    invalidCharsMessage="No se permiten caracteres especiales ni números en el segundo apellido"
    {...props}
  />
);