using System.Linq;
using FluentMigrator;
using Nop.Core.Domain.Catalog;
using Nop.Core.Domain.Configuration;

namespace Nop.Data.Migrations.Delsami
{
    [NopMigration("2026-12-01 10:00:00", "Enable complete category product listings", MigrationProcessType.Update)]
    public class CategoryProductListingMigration : ForwardOnlyMigration
    {
        private readonly INopDataProvider _dataProvider;

        public CategoryProductListingMigration(INopDataProvider dataProvider)
        {
            _dataProvider = dataProvider;
        }

        public override void Up()
        {
            var settingNames = new[]
            {
                nameof(CatalogSettings.ShowProductsFromSubcategories),
                nameof(CatalogSettings.IncludeFeaturedProductsInNormalLists)
            };

            foreach (var setting in settingNames)
            {
                var name = $"{nameof(CatalogSettings)}.{setting}".ToLowerInvariant();
                if (_dataProvider.GetTable<Setting>().Any(row => row.Name == name && row.StoreId == 0))
                {
                    Update.Table(nameof(Setting)).Set(new { Value = bool.TrueString }).Where(new { Name = name, StoreId = 0 });
                }
                else
                {
                    Insert.IntoTable(nameof(Setting)).Row(new { Name = name, Value = bool.TrueString, StoreId = 0 });
                }
            }
        }
    }
}
