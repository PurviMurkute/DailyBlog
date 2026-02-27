export interface newUser {
  name: string;
  email: string;
  password: string;
  photo?: string;
  gender: "male" | "female";
  dob: string;
}
