"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupAssociations = exports.MediaSetting = exports.MediaFolder = exports.MediaFile = exports.Team = exports.Testimonial = exports.PostCategory = exports.PostTag = exports.Post = exports.Tag = exports.Language = exports.Faq = exports.FaqCategory = exports.SimpleSliderItem = exports.SimpleSlider = exports.Widget = exports.Setting = exports.ProductAttribute = exports.ProductAttributeSet = exports.ProductOptionValue = exports.ProductOption = exports.ProductVariationItem = exports.ProductVariation = exports.ProductCrossSaleRelation = exports.ProductTagProduct = exports.ProductTag = exports.ProductLabelProduct = exports.ProductLabel = exports.ProductCollectionProduct = exports.ProductCollection = exports.ProductCategoryProduct = exports.ProductCategory = exports.Product = exports.Currency = exports.Brand = exports.Announcement = exports.Ad = exports.Slug = exports.Page = exports.Category = exports.MenuNode = exports.Menu = void 0;
const Menu_1 = __importDefault(require("./Menu"));
exports.Menu = Menu_1.default;
const MenuNode_1 = __importDefault(require("./MenuNode"));
exports.MenuNode = MenuNode_1.default;
const Category_1 = __importDefault(require("./Category"));
exports.Category = Category_1.default;
const Page_1 = __importDefault(require("./Page"));
exports.Page = Page_1.default;
const Slug_1 = __importDefault(require("./Slug"));
exports.Slug = Slug_1.default;
const Ad_1 = __importDefault(require("./Ad"));
exports.Ad = Ad_1.default;
const Announcement_1 = __importDefault(require("./Announcement"));
exports.Announcement = Announcement_1.default;
const Brand_1 = __importDefault(require("./Brand"));
exports.Brand = Brand_1.default;
const Currency_1 = __importDefault(require("./Currency"));
exports.Currency = Currency_1.default;
const Product_1 = __importDefault(require("./Product"));
exports.Product = Product_1.default;
const ProductCategory_1 = __importDefault(require("./ProductCategory"));
exports.ProductCategory = ProductCategory_1.default;
const ProductCategoryProduct_1 = __importDefault(require("./ProductCategoryProduct"));
exports.ProductCategoryProduct = ProductCategoryProduct_1.default;
const ProductCollection_1 = __importDefault(require("./ProductCollection"));
exports.ProductCollection = ProductCollection_1.default;
const ProductCollectionProduct_1 = __importDefault(require("./ProductCollectionProduct"));
exports.ProductCollectionProduct = ProductCollectionProduct_1.default;
const ProductLabel_1 = __importDefault(require("./ProductLabel"));
exports.ProductLabel = ProductLabel_1.default;
const ProductLabelProduct_1 = __importDefault(require("./ProductLabelProduct"));
exports.ProductLabelProduct = ProductLabelProduct_1.default;
const ProductTag_1 = __importDefault(require("./ProductTag"));
exports.ProductTag = ProductTag_1.default;
const ProductTagProduct_1 = __importDefault(require("./ProductTagProduct"));
exports.ProductTagProduct = ProductTagProduct_1.default;
const ProductCrossSaleRelation_1 = __importDefault(require("./ProductCrossSaleRelation"));
exports.ProductCrossSaleRelation = ProductCrossSaleRelation_1.default;
const ProductVariation_1 = __importDefault(require("./ProductVariation"));
exports.ProductVariation = ProductVariation_1.default;
const ProductVariationItem_1 = __importDefault(require("./ProductVariationItem"));
exports.ProductVariationItem = ProductVariationItem_1.default;
const ProductOption_1 = __importDefault(require("./ProductOption"));
exports.ProductOption = ProductOption_1.default;
const ProductOptionValue_1 = __importDefault(require("./ProductOptionValue"));
exports.ProductOptionValue = ProductOptionValue_1.default;
const ProductAttributeSet_1 = __importDefault(require("./ProductAttributeSet"));
exports.ProductAttributeSet = ProductAttributeSet_1.default;
const ProductAttribute_1 = __importDefault(require("./ProductAttribute"));
exports.ProductAttribute = ProductAttribute_1.default;
const Setting_1 = __importDefault(require("./Setting"));
exports.Setting = Setting_1.default;
const Widget_1 = __importDefault(require("./Widget"));
exports.Widget = Widget_1.default;
const SimpleSlider_1 = __importDefault(require("./SimpleSlider"));
exports.SimpleSlider = SimpleSlider_1.default;
const SimpleSliderItem_1 = __importDefault(require("./SimpleSliderItem"));
exports.SimpleSliderItem = SimpleSliderItem_1.default;
const FaqCategory_1 = __importDefault(require("./FaqCategory"));
exports.FaqCategory = FaqCategory_1.default;
const Faq_1 = __importDefault(require("./Faq"));
exports.Faq = Faq_1.default;
const Language_1 = __importDefault(require("./Language"));
exports.Language = Language_1.default;
const Tag_1 = __importDefault(require("./Tag"));
exports.Tag = Tag_1.default;
const Post_1 = __importDefault(require("./Post"));
exports.Post = Post_1.default;
const PostTag_1 = __importDefault(require("./PostTag"));
exports.PostTag = PostTag_1.default;
const PostCategory_1 = __importDefault(require("./PostCategory"));
exports.PostCategory = PostCategory_1.default;
const Testimonial_1 = __importDefault(require("./Testimonial"));
exports.Testimonial = Testimonial_1.default;
const Team_1 = __importDefault(require("./Team"));
exports.Team = Team_1.default;
// Media models
const MediaFile_1 = __importDefault(require("./MediaFile"));
exports.MediaFile = MediaFile_1.default;
const MediaFolder_1 = __importDefault(require("./MediaFolder"));
exports.MediaFolder = MediaFolder_1.default;
const MediaSetting_1 = __importDefault(require("./MediaSetting"));
exports.MediaSetting = MediaSetting_1.default;
// Set up associations
const setupAssociations = () => {
    // Existing associations
    Menu_1.default.associate({ MenuNode: MenuNode_1.default });
    MenuNode_1.default.associate({ Menu: Menu_1.default, MenuNode: MenuNode_1.default });
    Category_1.default.associate({ Category: Category_1.default });
    Page_1.default.associate({});
    Slug_1.default.associate({});
    Ad_1.default.associate({});
    Announcement_1.default.associate({});
    Brand_1.default.associate({});
    Currency_1.default.associate({});
    // Product-related associations
    Product_1.default.associate({
        Brand: Brand_1.default,
        ProductCategory: ProductCategory_1.default,
        ProductCollection: ProductCollection_1.default,
        ProductLabel: ProductLabel_1.default,
        ProductTag: ProductTag_1.default,
        ProductCrossSaleRelation: ProductCrossSaleRelation_1.default,
        ProductVariation: ProductVariation_1.default,
        ProductOption: ProductOption_1.default,
        ProductCategoryProduct: ProductCategoryProduct_1.default,
        ProductCollectionProduct: ProductCollectionProduct_1.default,
        ProductLabelProduct: ProductLabelProduct_1.default,
        ProductTagProduct: ProductTagProduct_1.default
    });
    ProductCategory_1.default.associate({
        ProductCategory: ProductCategory_1.default,
        Product: Product_1.default,
        ProductCategoryProduct: ProductCategoryProduct_1.default
    });
    ProductCollection_1.default.associate({
        Product: Product_1.default,
        ProductCollectionProduct: ProductCollectionProduct_1.default
    });
    ProductLabel_1.default.associate({
        Product: Product_1.default,
        ProductLabelProduct: ProductLabelProduct_1.default
    });
    ProductTag_1.default.associate({
        Product: Product_1.default,
        ProductTagProduct: ProductTagProduct_1.default
    });
    ProductCrossSaleRelation_1.default.associate({ Product: Product_1.default });
    ProductVariation_1.default.associate({
        Product: Product_1.default,
        ProductVariationItem: ProductVariationItem_1.default
    });
    ProductVariationItem_1.default.associate({
        ProductAttribute: ProductAttribute_1.default,
        ProductVariation: ProductVariation_1.default
    });
    ProductOption_1.default.associate({
        Product: Product_1.default,
        ProductOptionValue: ProductOptionValue_1.default
    });
    ProductOptionValue_1.default.associate({ ProductOption: ProductOption_1.default });
    ProductCategoryProduct_1.default.associate({});
    ProductCollectionProduct_1.default.associate({});
    ProductLabelProduct_1.default.associate({});
    ProductTagProduct_1.default.associate({});
    ProductAttributeSet_1.default.associate({ ProductAttribute: ProductAttribute_1.default });
    ProductAttribute_1.default.associate({
        ProductAttributeSet: ProductAttributeSet_1.default,
        ProductVariationItem: ProductVariationItem_1.default
    });
    // Other model associations
    Setting_1.default.associate({});
    Widget_1.default.associate({});
    SimpleSlider_1.default.associate({ SimpleSliderItem: SimpleSliderItem_1.default });
    SimpleSliderItem_1.default.associate({ SimpleSlider: SimpleSlider_1.default });
    FaqCategory_1.default.associate({ Faq: Faq_1.default });
    Faq_1.default.associate({ FaqCategory: FaqCategory_1.default });
    // Media model associations
    MediaFile_1.default.associate({ MediaFolder: MediaFolder_1.default, MediaSetting: MediaSetting_1.default });
    MediaFolder_1.default.associate({ MediaFile: MediaFile_1.default, MediaFolder: MediaFolder_1.default });
    MediaSetting_1.default.associate({ MediaFile: MediaFile_1.default });
    // New model associations
    Language_1.default.associate({});
    // Tag associations
    Tag_1.default.associate({ Post: Post_1.default, PostTag: PostTag_1.default });
    // Post associations
    Post_1.default.associate({ Tag: Tag_1.default, Category: Category_1.default, PostTag: PostTag_1.default, PostCategory: PostCategory_1.default });
    // Junction table associations
    PostTag_1.default.associate({});
    PostCategory_1.default.associate({});
    // Testimonial and Team associations
    Testimonial_1.default.associate({});
    Team_1.default.associate({});
};
exports.setupAssociations = setupAssociations;
