import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import type { Game } from "./game.entity";

@Entity("categories")
export class Category {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "text", name: "title", unique: true })
    title: string;

    @ManyToMany("Game", (game: Game) => game.categories, { onDelete: "RESTRICT" })
    games: Game[];
}

export type CreateCategoryInput = Pick<Category, "title">;
export type UpdateCategoryInput = Partial<CreateCategoryInput>;
