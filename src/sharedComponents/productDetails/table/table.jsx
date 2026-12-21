import style            from "./table.module.css";
import SecondaryHeading from "@/sharedComponents/heading/secondaryHeading";

function Table({ table }) {
  if (!table?.rows?.length) return null;

  return (
    <section className="wrapper">
      <div className="container">
        <SecondaryHeading title={table?.title} />
        <div className={style.tableWrapper}>
          {table.headerText && (<p className={`${style.content} ${style.marginBottom_10}`} dangerouslySetInnerHTML={{ __html: table.headerText }} />)}
          <table className={style.table}>
            <thead>
              <tr>
                {table.columns?.map((col, i) => (<th key={i} className={style.th}>{col}</th>))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (<td key={j} className={style.td} dangerouslySetInnerHTML={{ __html: cell }} />))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Table;
