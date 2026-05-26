import { environment } from "src/environments/environment";

export class UsuarioRequestBase{
    public App          : string = "";//environment.app.id;
    public Reference    : string = "";//environment.app.reference;
    public PartnerId    : string = "";//environment.partner.id;
    public PartnerKey   : string = "";//environment.partner.key;
}
export class UsuarioRequest extends UsuarioRequestBase{
    public Usuario?     : string;
    public CURP?        : string;
    public Origen?      : string;
    public Correo?      : string;

    public static create(meta:{Usuario?:string, CURP?:string, Origen?:string, Correo?:string}){
        const newItem = new UsuarioRequest();
        const result  = <UsuarioRequest> Object.assign(newItem, meta);  
        return result;
    }
}