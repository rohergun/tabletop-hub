import {Check, Column, DeleteDateColumn, Entity, JoinTable, ManyToMany, OneToMany} from "typeorm";
import { Timestamped } from "../db/common.model";
import { Category } from "./category.entity";
import {Review} from "../reviews/review.entity";

@Check("chk_games_min_players", `"min_players" >= 1`)
@Check("chk_games_max_players", `"max_players" >= "min_players"`)
@Check("chk_games_complexity", `"complexity" between 1 and 5`)
@Entity("games")
export class Game extends Timestamped {
    @Column({ type: "text", name: "title", unique: true})
    title: string;

    @Column({ type: "text", name: "game_description" })
    description: string;

    @Column({ type: "integer", name: "published_year" })
    publishedYear: number;

    @Column({ type: "integer", name: "min_players" })
    minPlayers: number;

    @Column({ type: "integer", name: "max_players" })
    maxPlayers: number;

    @Column({ type: "integer", name: "min_age", nullable: true })
    minAge: number | null;

    @Column({ type: "integer", name: "complexity"})
    complexity: number;

    // @Column({ type: "text", name: "cover_url", nullable: true })
    // coverURL: string | null;

    @Column({ type: "text", name: "publisher", nullable: true })
    publisher: string | null;

    @ManyToMany(() => Category, (category) => category.games, { onDelete: "CASCADE" })
    @JoinTable({
        name: "game_categories",
        joinColumn: { name: "game_id", referencedColumnName: "id" },
        inverseJoinColumn: { name: "category_id", referencedColumnName: "id" },
    })
    categories: Category[];

    @OneToMany("Review", (review: Review)=>review.game)
    reviews: Review[];

    @DeleteDateColumn({ name: "deleted_at" })
    deletedAt: Date | null;
}

// export type CreateGameInput = Pick<Game,
//     "title" | "description" | "publishedYear" | "minPlayers" | "maxPlayers"
//     | "minAge" | "complexity" | "coverURL" | "publisher"
// > & { categoryIds: number[] };

// export type UpdateGameInput = Partial<CreateGameInput>;
