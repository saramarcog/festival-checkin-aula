import { DeleteItemCommand } from 'dynamodb-toolbox/entity/actions/delete';
import { MODELO_ARTICULO, MODELO_TIENDA, TABLA_ARTICULOS } from '../../models/tienda-articulo.model.mjs';
 
export async function eliminarArticuloRepository(articuloId) {
  await MODELO_ARTICULO.build(DeleteItemCommand)
    .key({ articuloId })
    .send();
}