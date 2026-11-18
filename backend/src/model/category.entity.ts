import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import type { Game } from "./game.entity";

@Entity("categories")
export class Category {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "text", name: "title", unique: true })
    title: string;

    @Column({ type: "text", name: "category_description", nullable: true })
    description: string | null;

    @ManyToMany("Game", (game: Game) => game.categories, { onDelete: "RESTRICT" })
    games: Game[];
}

export type CreateCategoryInput = Pick<Category, "title" | "description">;
export type UpdateCategoryInput = Partial<CreateCategoryInput>;
