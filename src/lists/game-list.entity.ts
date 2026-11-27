import {Column, Entity, JoinColumn, ManyToOne, OneToMany, Unique} from "typeorm";
import {Timestamped} from "../db/common.model";
import {User} from "../users/user.entity";
import {GameListItem} from "./game-list-item.entity";

@Unique("uq_game_lists_user_name", ["userId", "name"])
@Entity("game_lists")
export class GameList extends Timestamped{

    @Column({type:"integer", name:"user_id"})
    userId : number;

    @ManyToOne(()=>User, {onDelete:"CASCADE"})
    @JoinColumn({name:"user_id"})
    user : User;

    @Column({type:"text", name:"list_name"})
    name : string;

    @Column({type:"text", name:"list_description", nullable:true})
    description : string | null;

    @Column({type:"boolean", name:"is_public", default:true})
    isPublic : boolean;

    @OneToMany("GameListItem", (item:GameListItem) => item.list)
    items : GameListItem[]
}