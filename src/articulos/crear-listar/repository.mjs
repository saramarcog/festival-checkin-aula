import { PutItemCommand } from 'dynamodb-toolbox/entity/actions/put';
import { ScanCommand } from 'dynamodb-toolbox/table/actions/scan';
import { MODELO_ARTICULO, MODELO_TIENDA, TABLA_ARTICULOS } from '../../models/tienda-articulo.model.mjs';

export async function crearArticuloRepository(articulo) {
  await MODELO_ARTICULO.build(PutItemCommand)
    .item(articulo)
    .options({ condition: { attr: 'articuloId', exists: false } })
    .send();
}

export async function listarArticulosRepository() {
  const { Items = [] } = await TABLA_ARTICULOS.build(ScanCommand)
    .entities(MODELO_ARTICULO)
    .options({ consistent: true })
    .send();
  return Items;
}