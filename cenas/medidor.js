/* A cada segundo vê se o aparelho dá conta, e decide a densidade do desenho. Duas medidas ruins seguidas, ou uma muito ruim e lisa (menos de 14 quadros, sem
   engasgo: um buraco grande é carga, não aparelho fraco), baixam a densidade; três boas a sobem, se ela nunca baixou. No piso da densidade, três medidas
   seguidas abaixo de 20 quadros por segundo devolvem a imagem fixa. Não conta a medida que "vale" recusa nem a que tem um buraco de quase um segundo (a aba
   voltou, o aparelho engasgou). Sem página e sem 3D aqui dentro: o scripts/testes/cenas_medidor.mjs confere. */
export function medidor({lim,vale,muda,cai}){let ini=0,antes=0,cont=0,buraco=0,mau=0,bom=0,fraco=0,baixou=false;const poe=l=>muda(lim=l);
return{zera(){ini=0;mau=fraco=0},recomeca(){ini=0},
conta(t){if(!ini){ini=antes=t;cont=buraco=0}buraco=Math.max(buraco,t-antes);antes=t;cont++;if(t-ini<=1000)return;const q=cont*1000/(t-ini),liso=buraco<300,ok=vale()&&buraco<900;ini=t;cont=buraco=0;if(!ok)return void(mau=bom=fraco=0);
 mau=q<26?mau+1:0;bom=q>50?bom+1:0;fraco=lim<.8&&q<20?fraco+1:0;if(fraco>2)return cai();const pessimo=mau&&q<14&&liso;if((mau>1||pessimo)&&lim>.8){const l=lim>1.2&&!pessimo?1:.75;mau=0;baixou=true;poe(l)}else if(bom>2&&!baixou&&lim<2)poe(2)}}}
