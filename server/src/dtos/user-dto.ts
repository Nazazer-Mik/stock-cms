class UserDTO {
  name: string;
  email: string;
  joined: Date;
  isActivated: string;

  constructor(model: any) {
    this.name = model.name;
    this.email = model.email;
    this.joined = model.joined;
    this.isActivated = model.isActivated;
  }
}

export default UserDTO;
