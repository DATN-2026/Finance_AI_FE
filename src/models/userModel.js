export class User {
  constructor(data) {
    this.id = data.id || "";
    this.email = data.email || "";
    this.name = data.name || "";
    this.role = data.role || "user";
    this.status = data.status || "active";
    this.createdAt = data.created_at || null;
    this.updatedAt = data.updated_at || null;
  }
}

export class UpdateUserRequest {
  constructor(data) {
    if (data.email !== undefined) this.email = data.email;
    if (data.password !== undefined) this.password = data.password;
    if (data.name !== undefined) this.name = data.name;
    
    // Additional fields for admin
    if (data.role !== undefined) this.role = data.role;
    if (data.status !== undefined) this.status = data.status;
  }
}
