export interface BaseEntity {
    id : number;
    createdAt : string;
}

export interface Timestamped extends BaseEntity {
    updatedAt : string;
}

export interface LookupEntity {
    id : number;
    title : string;
    description : string | null;
}

export type CreateLookupInput = Omit<LookupEntity, 'id'>;

export type UpdateLookupInput = Partial<CreateLookupInput>;