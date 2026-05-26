export class ProfileResponse {
    public CURP    : string = '';
    public RFC     : string = '';
    public Permisos: ProfileResponsePerms[] =  [];
    public Origen  : string = '';
    public Login   : string = '';
}

export class ProfileResponsePerms {
    public Activo         : Number = 0;
    public ClaveAplicacion: String = '';
    public ConcedidoPor   : String = '';
    public Login          : String = '';
    public Permiso        : String = '';
    public Valor          : String = '';
}