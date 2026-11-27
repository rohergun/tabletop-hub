import {CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryColumn} from "typeorm";
import {Game} from "../games/game.entity";
import {GameList} from "./game-list.entity";

@Entity("game_list_items")
export class GameListItem {

    @PrimaryColumn({type:"integer", name:"list_id"})
    listId : number;

    @PrimaryColumn({type:"integer", name:"game_id"})
    gameId : number

    @ManyToOne(()=>GameList, (list)=>list.items, {onDelete:"CASCADE"})
    @JoinColumn({name:"list_id"})
    list : GameList;

    @ManyToOne(()=>Game, {onDelete:"CASCADE"})
    @JoinColumn({name:"game_id"})
    game: Game;

    @CreateDateColumn({name:"added_at"})
    addedAt: Date;
}