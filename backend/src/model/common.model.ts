import { CreateDateColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

export abstract class BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @CreateDateColumn({name: "created_at"})
    createdAt: Date;
}

export abstract class Timestamped extends BaseEntity {
    @UpdateDateColumn({name: "updated_at"})
    updatedAt: Date;
}
