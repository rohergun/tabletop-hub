import {Check, Column, Entity, JoinColumn, ManyToOne, Unique} from "typeorm";
import {Timestamped} from "../db/common.model";
import {User} from "../users/user.entity";
import {Game} from "../games/model/game.entity";

@Unique("uq_reviews_user_game", ["userId", "gameId"])
@Check("chk_reviews_rating", `"rating" between 1 and 10`)
@Entity("reviews")
export class Review extends Timestamped{

    @Column({type:"integer", name:"user_id"})
    userId : number;

    @ManyToOne(()=>User, {onDelete:"CASCADE"})
    @JoinColumn({name:"user_id"})
    user : User;

    @Column({type:"integer", name:"game_id"})
    gameId : number;

    @ManyToOne(()=>Game, (game)=> game.reviews, {onDelete:"CASCADE"})
    @JoinColumn({name:"game_id"})
    game : Game;

    @Column({type:"integer", name:"rating"})
    rating : number;

    @Column({type:"boolean", name: "is_recommended", default:true})
    isRecommended : boolean;

    @Column({type:"text", name:"content", nullable:true})
    content : string | null;
}