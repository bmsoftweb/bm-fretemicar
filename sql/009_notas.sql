-- freteMicar web: números das NF-e transportadas pelo CT-e (separados por vírgula), gravados na captura.
USE cteauto;

ALTER TABLE cte_recebidos
  ADD COLUMN notas VARCHAR(200) NULL COMMENT 'Números das NF-e do CT-e, separados por vírgula' AFTER valor;

/* Reversão:
ALTER TABLE cte_recebidos DROP COLUMN notas;
*/
