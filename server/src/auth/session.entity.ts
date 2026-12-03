import {Column, DeleteDateColumn, Entity, Index, PrimaryColumn} from "typeorm";

@Entity("sessions")
export class Session {
    @PrimaryColumn("text")
    id: string;

    @Index()
    @Column({type: "integer"})
    expiredAt: number = Date.now();

    @Column({type: "text"})
    json: string;

    @DeleteDateColumn()
    destroyedAt?: Date;
}
