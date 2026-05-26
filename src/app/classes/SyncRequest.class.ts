import { Observable, firstValueFrom } from "rxjs";

export class SyncRequestStatus {
    static readonly GENERIC                         : number =   0; 
    static readonly CONTINUE                        : number = 100;
    static readonly SWITCHING_PROTOCOLS             : number = 101;
    static readonly PROCESSING                      : number = 102;
    static readonly EARLY_HINTS                     : number = 103;
    static readonly OK                              : number = 200;
    static readonly CREATED                         : number = 201;
    static readonly ACCEPTED                        : number = 202;
    static readonly NON_AUTHORITATIVE_INFORMATION   : number = 203;
    static readonly NO_CONTENT                      : number = 204;
    static readonly RESET_CONTENT                   : number = 205;
    static readonly PARTIAL_CONTENT                 : number = 206;
    static readonly MULTI_STATUS                    : number = 207;
    static readonly ALREADY_REPORTED                : number = 208;
    static readonly IM_USED                         : number = 226;
    static readonly MULTIPLE_CHOICES                : number = 300;
    static readonly MOVED_PERMANENTLY               : number = 301;
    static readonly FOUND                           : number = 302;
    static readonly SEE_OTHER                       : number = 303;
    static readonly NOT_MODIFIED                    : number = 304;
    static readonly USE_PROXY                       : number = 305;
    static readonly TEMPORARY_REDIRECT              : number = 307;
    static readonly PERMANENT_REDIRECT              : number = 308;
    static readonly BAD_REQUEST                     : number = 400;
    static readonly UNAUTHORIZED                    : number = 401;
    static readonly PAYMENT_REQUIRED                : number = 402;
    static readonly FORBIDDEN                       : number = 403;
    static readonly NOT_FOUND                       : number = 404;
    static readonly METHOD_NOT_ALLOWED              : number = 405;
    static readonly NOT_ACCEPTABLE                  : number = 406;
    static readonly PROXY_AUTHENTICATION_REQUIRED   : number = 407;
    static readonly REQUEST_TIMEOUT                 : number = 408;
    static readonly CONFLICT                        : number = 409;
    static readonly GONE                            : number = 410;
    static readonly LENGTH_REQUIRED                 : number = 411;
    static readonly PRECONDITION_FAILED             : number = 412;
    static readonly PAYLOAD_TOO_LARGE               : number = 413;
    static readonly URI_TOO_LONG                    : number = 414;
    static readonly UNSUPPORTED_MEDIA_TYPE          : number = 415;
    static readonly RANGE_NOT_SATISFIABLE           : number = 416;
    static readonly EXPECTATION_FAILED              : number = 417;
    static readonly IM_A_TEAPOT                     : number = 418;
    static readonly MISDIRECTED_REQUEST             : number = 421;
    static readonly UNPROCESSABLE_CONTENT           : number = 422;
    static readonly LOCKED                          : number = 423;
    static readonly FAILED_DEPENDENCY               : number = 424;
    static readonly UPGRADE_REQUIRED                : number = 426;
    static readonly PRECONDITION_REQUIRED           : number = 428;
    static readonly TOO_MANY_REQUESTS               : number = 429;
    static readonly REQUEST_HEADER_FIELDS_TOO_LARGE : number = 431;
    static readonly UNAVAILABLE_FOR_LEGAL_REASONS   : number = 451;
    static readonly INTERNAL_SERVER_ERROR           : number = 500;
    static readonly NOT_IMPLEMENTED                 : number = 501;
    static readonly BAD_GATEWAY                     : number = 502;
    static readonly SERVICE_UNAVAILABLE             : number = 503;
    static readonly GATEWAY_TIMEOUT                 : number = 504;
    static readonly VARIANT_ALSO_NEGOTIATES         : number = 506;
    static readonly INSUFFICIENT_STORAGE            : number = 507;
    static readonly LOOP_DETECTED                   : number = 508;
    static readonly NOT_EXTENDED                    : number = 510;
    static readonly NETWORK_AUTHENTICATION_REQUIRED : number = 511;
}

export class SyncRequestError {
    public type    : number =  0; 
    public message : string = '';
}

export class SyncRequest<T>{
    private _errors : SyncRequestError[] =[];
    private _constructor : { new(): T; } = <{ new() : T;}>{};
    private _result: T | undefined;
    private _completedQuery= false;

    public constructor(constructor:{new():T}){this._constructor = constructor;}

    private existType(type:number){return this._errors.filter(err=>err.type==type).length > 0;}
    private wrap(item: T){this._result =item}

    public isCompleted(){return this._completedQuery};
    public isErrorPresent(){return this._errors.length > 0};
    public isState = (type: number) => this.existType(type);

    public registerError(message: string, type:number = SyncRequestStatus.GENERIC){this._errors.push({type,message});}
    public errors = () => this._errors;
    public complete(){ this._completedQuery=true;   }

    public static create<T>(C: {new():T}) : SyncRequest<T>{return new SyncRequest<T>(C);}

    public async process(request: Observable<T>){
            try{
                const result = await firstValueFrom(request);
                this.wrap(result);
                this.complete();
            }catch(e:any){
                this.registerError(e.message,e.status);
            }
    }
    public getValue(){return this._result;}
    public getValueOrDefault(){return this._result ?? new (this._constructor)();}
}

