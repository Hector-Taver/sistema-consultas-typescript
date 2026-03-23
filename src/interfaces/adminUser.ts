export interface AdminUser {
    id: number;
    name: string;
    email: string;
    accessLevel: "total" | "operational" | "finance";
}
