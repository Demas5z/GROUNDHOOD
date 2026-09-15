/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Seed tambahan: 50 produk thrift (30 Outerwear, 20 Bottom).
 * Idempotent - produk yang slug-nya sudah ada akan dilewati, jadi aman dijalankan ulang.
 * Jalankan dengan: node prisma/seed-products.js
 */
const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

const products = [
  {"name":"RUST BOMBER JACKET","slug":"rust-bomber-jacket","price":189000,"originalPrice":189000,"stock":1,"description":"Bomber jacket warna rust dengan siluet klasik dan rib knit di pergelangan. Kondisi grade A, tidak ada noda maupun sobek, fit oversized untuk ukuran M-L.","image":"/uploads/products/813027c4-ab83-4507-a07e-397ebf72933b.webp","category":"Outerwear"},
  {"name":"BLACK LEATHER BIKER JACKET","slug":"black-leather-biker-jacket","price":389000,"originalPrice":449000,"stock":1,"description":"Jaket kulit biker hitam dengan zipper asimetris dan belt pinggang. Kulit masih lentur, lining utuh, resleting berfungsi normal. Size L.","image":"/uploads/products/87969186-446c-4916-a8f6-5cfd49c7516c.webp","category":"Outerwear"},
  {"name":"SHERPA DENIM JACKET","slug":"sherpa-denim-jacket","price":249000,"originalPrice":249000,"stock":1,"description":"Denim jacket light wash dengan kerah sherpa hangat. Fade natural khas denim vintage, semua kancing lengkap. Size M.","image":"/uploads/products/06973437-237d-4aef-8904-bb6ab6ed4568.webp","category":"Outerwear"},
  {"name":"BROWN LEATHER JACKET","slug":"brown-leather-jacket","price":329000,"originalPrice":329000,"stock":1,"description":"Jaket kulit coklat cafe racer dengan patina lembut hasil pemakaian. Tidak ada retak pada kulit, jahitan rapat. Size M-L.","image":"/uploads/products/fcc0dc58-433d-4eb8-9650-8aef53ab8a84.webp","category":"Outerwear"},
  {"name":"CORDUROY COLLAR DENIM JACKET","slug":"corduroy-collar-denim-jacket","price":239000,"originalPrice":239000,"stock":1,"description":"Denim trucker jacket wash gelap dengan kerah corduroy kontras. Potongan boxy, kondisi sangat baik tanpa fade berlebih. Size M.","image":"/uploads/products/99ad7c2f-53e8-46de-9556-20c300239d18.webp","category":"Outerwear"},
  {"name":"NAVY TAILORED BLAZER","slug":"navy-tailored-blazer","price":199000,"originalPrice":199000,"stock":1,"description":"Blazer navy single breasted bahan wool blend. Bantalan bahu masih tegak, kancing original lengkap. Cocok untuk semi formal. Size M.","image":"/uploads/products/9ab0e4dd-44ca-4eb4-ada5-c476631ee970.webp","category":"Outerwear"},
  {"name":"LIGHT WASH DENIM JACKET","slug":"light-wash-denim-jacket","price":209000,"originalPrice":209000,"stock":1,"description":"Denim jacket light wash klasik dengan dua chest pocket. Bahan tebal, warna merata, tanpa cacat berarti. Size M.","image":"/uploads/products/056d4f25-7196-4a6d-983c-1ea9a2d5023c.webp","category":"Outerwear"},
  {"name":"WHITE CREWNECK SWEATSHIRT","slug":"white-crewneck-sweatshirt","price":129000,"originalPrice":129000,"stock":2,"description":"Sweatshirt crewneck putih polos dengan fleece bagian dalam. Warna masih bersih, rib bawah dan lengan masih kencang. Size L.","image":"/uploads/products/ec7ce1e0-393f-402e-a41d-21fcf7ad46da.webp","category":"Outerwear"},
  {"name":"WHITE PULLOVER HOODIE","slug":"white-pullover-hoodie","price":149000,"originalPrice":149000,"stock":1,"description":"Hoodie pullover putih dengan kantong kanguru dan tali serut lengkap. Bahan fleece tebal, jatuhnya relaxed. Size L.","image":"/uploads/products/bebb1313-6d69-40a4-b7d9-83839f902540.webp","category":"Outerwear"},
  {"name":"CAMEL OVERSHIRT COAT","slug":"camel-overshirt-coat","price":229000,"originalPrice":229000,"stock":1,"description":"Overshirt coat warna camel potongan panjang dengan kancing depan. Bahan tebal cocok untuk layering, kondisi grade A. Size M-L.","image":"/uploads/products/e786ce9c-2341-4bf0-aa51-c1f413205c1d.webp","category":"Outerwear"},
  {"name":"BEIGE OVERSIZED BLAZER","slug":"beige-oversized-blazer","price":199000,"originalPrice":239000,"stock":1,"description":"Blazer oversized warna beige dengan bahu drop dan lengan panjang. Bahan adem, tidak kaku, kondisi sangat terawat. Size L.","image":"/uploads/products/50a03502-f930-4f5e-a31e-1c9367496ab6.webp","category":"Outerwear"},
  {"name":"SAGE LINEN BLAZER","slug":"sage-linen-blazer","price":189000,"originalPrice":189000,"stock":1,"description":"Blazer linen warna sage green dengan dua kantong depan. Bahan ringan dan breathable, ideal untuk cuaca panas. Size M.","image":"/uploads/products/70bbcd1e-e84d-4746-8cff-778cf8592aa0.webp","category":"Outerwear"},
  {"name":"PRINTED CORDUROY JACKET","slug":"printed-corduroy-jacket","price":179000,"originalPrice":179000,"stock":1,"description":"Jaket corduroy dengan sablon grafis di bagian depan. Warna masih pekat, tekstur corduroy belum botak. Size M.","image":"/uploads/products/14299727-6dc9-4ed6-aa7e-4459462eeec2.webp","category":"Outerwear"},
  {"name":"NEUTRAL TONE HOODIE","slug":"neutral-tone-hoodie","price":139000,"originalPrice":139000,"stock":2,"description":"Hoodie warna netral dengan potongan boxy dan hood tebal. Bahan cotton fleece, nyaman dipakai harian. Size M-L.","image":"/uploads/products/87ca9fe2-f0b7-44d2-8922-07430f8ab35e.webp","category":"Outerwear"},
  {"name":"SAGE GREEN HOODIE","slug":"sage-green-hoodie","price":145000,"originalPrice":145000,"stock":1,"description":"Hoodie sage green dengan jahitan rapi dan kantong depan. Warna soft, tidak pudar, kondisi grade A. Size L.","image":"/uploads/products/410080a3-2a00-4aab-a95e-0f07ce1612c0.webp","category":"Outerwear"},
  {"name":"DUSTY PINK HOODIE","slug":"dusty-pink-hoodie","price":139000,"originalPrice":165000,"stock":1,"description":"Hoodie dusty pink potongan cropped dengan bahan fleece lembut. Warna masih rata, tanpa pilling berlebih. Size M.","image":"/uploads/products/b40ff0f3-2089-4be6-add5-5ebcf855def3.webp","category":"Outerwear"},
  {"name":"ROYAL BLUE HOODIE","slug":"royal-blue-hoodie","price":149000,"originalPrice":149000,"stock":1,"description":"Hoodie royal blue dengan bordir kecil di dada. Bahan tebal dan hangat, tali hood lengkap. Size L.","image":"/uploads/products/bcf38a13-ba1a-4dc3-b494-a5d9cc0c3490.webp","category":"Outerwear"},
  {"name":"NAVY CREWNECK SWEATSHIRT","slug":"navy-crewneck-sweatshirt","price":135000,"originalPrice":135000,"stock":1,"description":"Sweatshirt crewneck navy dengan garis putih di lengan. Potongan relaxed, kondisi sangat baik. Size L.","image":"/uploads/products/222f166b-f905-4718-a4e3-4820c644fac9.webp","category":"Outerwear"},
  {"name":"ORANGE VINTAGE BLAZER","slug":"orange-vintage-blazer","price":185000,"originalPrice":185000,"stock":1,"description":"Blazer vintage warna orange dengan kancing depan dan lining penuh. Statement piece untuk gaya retro. Size M.","image":"/uploads/products/acc2e3c1-66ec-4f40-964c-69d333053a7d.webp","category":"Outerwear"},
  {"name":"SHEARLING LEATHER JACKET","slug":"shearling-leather-jacket","price":429000,"originalPrice":429000,"stock":1,"description":"Jaket kulit dengan lapisan shearling pada kerah dan bagian dalam. Sangat hangat, kondisi kulit masih prima. Size L.","image":"/uploads/products/a86ad8dd-1ddc-437f-bd68-1e800a6280ef.webp","category":"Outerwear"},
  {"name":"BLUE SUIT JACKET","slug":"blue-suit-jacket","price":209000,"originalPrice":209000,"stock":1,"description":"Suit jacket biru single breasted dengan potongan slim. Jahitan rapi, lining tidak sobek, siap pakai. Size M.","image":"/uploads/products/23c178d0-1842-4da3-8ee2-d82fd8554313.webp","category":"Outerwear"},
  {"name":"GREY WOOL OVERSHIRT","slug":"grey-wool-overshirt","price":229000,"originalPrice":229000,"stock":1,"description":"Overshirt wool abu-abu dengan kancing depan dan dua kantong dada. Bahan tebal, cocok dipakai sebagai outer ringan. Size L.","image":"/uploads/products/f3d3f1b3-1c0d-4cd8-80f8-c9c7c7814eee.webp","category":"Outerwear"},
  {"name":"WHITE UTILITY SHIRT JACKET","slug":"white-utility-shirt-jacket","price":169000,"originalPrice":169000,"stock":1,"description":"Shirt jacket putih dengan empat kantong utility. Bahan katun tebal, warna masih bersih merata. Size M.","image":"/uploads/products/5fdd6132-3bc3-4d77-9600-0b2052a41945.webp","category":"Outerwear"},
  {"name":"CREAM SINGLE BREASTED BLAZER","slug":"cream-single-breasted-blazer","price":199000,"originalPrice":199000,"stock":1,"description":"Blazer cream single breasted dengan notch lapel klasik. Potongan rapi, tidak ada noda, kondisi grade A. Size M.","image":"/uploads/products/a49bbadd-06c6-4efb-a6ec-5240562d13ad.webp","category":"Outerwear"},
  {"name":"IVORY RELAXED BLAZER","slug":"ivory-relaxed-blazer","price":195000,"originalPrice":229000,"stock":1,"description":"Blazer ivory potongan relaxed dengan bahu natural. Bahan jatuh dan tidak kaku, cocok untuk daily smart casual. Size L.","image":"/uploads/products/c0dd2539-9343-48b6-92de-dcd2cf5aa8a5.webp","category":"Outerwear"},
  {"name":"OFF WHITE SUIT JACKET","slug":"off-white-suit-jacket","price":215000,"originalPrice":215000,"stock":1,"description":"Suit jacket off white dengan lining halus dan kancing tanduk. Kondisi sangat terawat, tanpa kuning di ketiak. Size M.","image":"/uploads/products/a0960b5d-f569-4395-96e2-cf225809fb9f.webp","category":"Outerwear"},
  {"name":"WHITE DOUBLE BREASTED BLAZER","slug":"white-double-breasted-blazer","price":239000,"originalPrice":239000,"stock":1,"description":"Blazer putih double breasted dengan siluet tegas. Bahan medium weight, jahitan kuat, statement piece. Size M-L.","image":"/uploads/products/0d39e4e5-a044-413b-ae27-d08137bdf837.webp","category":"Outerwear"},
  {"name":"PINSTRIPE VINTAGE BLAZER","slug":"pinstripe-vintage-blazer","price":189000,"originalPrice":189000,"stock":1,"description":"Blazer vintage motif pinstripe warna gelap. Potongan klasik era 90an, kancing lengkap. Size L.","image":"/uploads/products/9f0174b5-7d11-46e3-9f8c-e7b64a1965fc.webp","category":"Outerwear"},
  {"name":"KHAKI UTILITY JACKET","slug":"khaki-utility-jacket","price":199000,"originalPrice":199000,"stock":1,"description":"Utility jacket khaki dengan dua kantong dada dan lengan bisa digulung. Bahan katun twill, kondisi grade A. Size M-L.","image":"/uploads/products/9f81255e-caaf-4845-b33f-c7e574d8af1f.webp","category":"Outerwear"},
  {"name":"TAN CLASSIC BLAZER","slug":"tan-classic-blazer","price":179000,"originalPrice":179000,"stock":1,"description":"Blazer tan potongan klasik dengan dua kancing depan. Warna netral mudah dipadukan, kondisi sangat baik. Size M.","image":"/uploads/products/593b7300-09fc-4c3c-9f92-053eb61dab50.webp","category":"Outerwear"},
  {"name":"BLACK SELVEDGE JEANS","slug":"black-selvedge-jeans","price":189000,"originalPrice":189000,"stock":1,"description":"Jeans hitam selvedge dengan potongan straight. Bahan raw denim tebal, fade masih minimal. Size 32.","image":"/uploads/products/4a47a33d-accc-463a-9519-b4e4bda3bf16.webp","category":"Bottom"},
  {"name":"BLACK STRAIGHT JEANS","slug":"black-straight-jeans","price":175000,"originalPrice":175000,"stock":1,"description":"Jeans hitam potongan straight dengan mid rise. Warna masih pekat, kancing dan resleting normal. Size 31.","image":"/uploads/products/a67b02c7-7084-4ba6-924b-050d41cdee42.webp","category":"Bottom"},
  {"name":"INDIGO WIDE LEG JEANS","slug":"indigo-wide-leg-jeans","price":199000,"originalPrice":199000,"stock":1,"description":"Jeans indigo potongan wide leg dengan panjang full. Bahan denim tebal, jatuhnya rapi. Size 33.","image":"/uploads/products/83ea4090-a4e2-4807-b1ae-7ad2bd1a4218.webp","category":"Bottom"},
  {"name":"DARK WASH LOOSE JEANS","slug":"dark-wash-loose-jeans","price":185000,"originalPrice":219000,"stock":1,"description":"Jeans dark wash potongan loose fit. Kondisi grade A, tidak ada robek di selangkangan. Size 32.","image":"/uploads/products/80a1aa17-0719-42ff-9f94-23a1cd0e5097.webp","category":"Bottom"},
  {"name":"RUST WIDE LEG TROUSERS","slug":"rust-wide-leg-trousers","price":159000,"originalPrice":159000,"stock":1,"description":"Celana wide leg warna rust dengan pinggang bertali. Bahan jatuh dan adem, cocok untuk gaya vintage. Size M.","image":"/uploads/products/6a0ab0d1-a9a3-447d-bef2-928aca57f98a.webp","category":"Bottom"},
  {"name":"LIGHT WASH MOM JEANS","slug":"light-wash-mom-jeans","price":165000,"originalPrice":165000,"stock":1,"description":"Mom jeans light wash dengan high waist dan potongan tapered. Fade natural, kondisi terawat. Size 29.","image":"/uploads/products/3d2cbeea-4a3d-4c14-87a6-3939ca8f634c.webp","category":"Bottom"},
  {"name":"STONEWASH STRAIGHT JEANS","slug":"stonewash-straight-jeans","price":179000,"originalPrice":179000,"stock":1,"description":"Jeans stonewash potongan straight klasik. Bahan denim medium weight, semua kantong utuh. Size 32.","image":"/uploads/products/3bbedc7a-91a8-4e60-a074-c70ed8817616.webp","category":"Bottom"},
  {"name":"DISTRESSED DENIM SHORTS","slug":"distressed-denim-shorts","price":119000,"originalPrice":119000,"stock":2,"description":"Celana pendek denim dengan detail distress di bagian paha. Potongan mid length, nyaman untuk harian. Size 30.","image":"/uploads/products/260c5699-db42-4ecc-931b-610bfdcfd1a9.webp","category":"Bottom"},
  {"name":"GRAFFITI PRINT BAGGY JEANS","slug":"graffiti-print-baggy-jeans","price":189000,"originalPrice":189000,"stock":1,"description":"Baggy jeans dengan sablon grafiti hitam di seluruh bagian depan. Statement piece, kondisi sangat baik. Size 34.","image":"/uploads/products/2ef61cce-ea8a-4164-be82-8bd5c1d073e7.webp","category":"Bottom"},
  {"name":"LIGHT BLUE TAPERED JEANS","slug":"light-blue-tapered-jeans","price":169000,"originalPrice":169000,"stock":1,"description":"Jeans biru muda potongan tapered dengan fade halus. Bahan lentur, nyaman dipakai seharian. Size 31.","image":"/uploads/products/ffb7c1fc-d8ed-4e9c-b985-609283719543.webp","category":"Bottom"},
  {"name":"BROWN UTILITY TROUSERS","slug":"brown-utility-trousers","price":179000,"originalPrice":179000,"stock":1,"description":"Celana utility warna coklat dengan detail tali pada bagian bawah. Bahan katun tebal, potongan relaxed. Size M.","image":"/uploads/products/565a4b34-41eb-4a6b-990d-006e46739d29.webp","category":"Bottom"},
  {"name":"GREY SWEATPANTS","slug":"grey-sweatpants","price":129000,"originalPrice":149000,"stock":2,"description":"Sweatpants abu-abu dengan tali serut dan karet di bagian bawah. Bahan fleece lembut, tidak melar. Size L.","image":"/uploads/products/d86047e5-f921-457e-8b02-2e1a1323be14.webp","category":"Bottom"},
  {"name":"CLASSIC BLUE DENIM JEANS","slug":"classic-blue-denim-jeans","price":175000,"originalPrice":175000,"stock":1,"description":"Jeans biru klasik dengan potongan regular fit. Warna merata, jahitan masih kuat semua. Size 32.","image":"/uploads/products/ec370f4d-886e-4670-b310-33f845de932f.webp","category":"Bottom"},
  {"name":"MUSTARD CROPPED TROUSERS","slug":"mustard-cropped-trousers","price":145000,"originalPrice":145000,"stock":1,"description":"Celana cropped warna mustard dengan belt bawaan. Bahan ringan, panjang di atas mata kaki. Size M.","image":"/uploads/products/28663149-03d3-4f5f-8fcd-c1fa1ae436f1.webp","category":"Bottom"},
  {"name":"WHITE CARGO JOGGER PANTS","slug":"white-cargo-jogger-pants","price":165000,"originalPrice":165000,"stock":1,"description":"Cargo jogger putih dengan kantong besar di samping dan karet di bawah. Warna masih bersih. Size L.","image":"/uploads/products/bf608960-f9e8-487b-bec0-a6df93a2e366.webp","category":"Bottom"},
  {"name":"LILAC CARGO PANTS","slug":"lilac-cargo-pants","price":159000,"originalPrice":159000,"stock":1,"description":"Cargo pants warna lilac dengan enam kantong dan pinggang bertali. Kondisi grade A. Size M.","image":"/uploads/products/a7d52f61-ae83-4001-8097-4b891a36bcab.webp","category":"Bottom"},
  {"name":"BROWN SLIM CHINO PANTS","slug":"brown-slim-chino-pants","price":149000,"originalPrice":149000,"stock":1,"description":"Chino slim fit warna coklat dengan bahan stretch ringan. Nyaman untuk kerja maupun jalan. Size 31.","image":"/uploads/products/b53b761b-4b5f-4b6e-9e6c-d4b199b92e17.webp","category":"Bottom"},
  {"name":"TURQUOISE JOGGER PANTS","slug":"turquoise-jogger-pants","price":135000,"originalPrice":135000,"stock":1,"description":"Jogger pants warna turquoise dengan tali serut putih. Bahan lembut dan ringan, kondisi sangat baik. Size M.","image":"/uploads/products/4e3e1e46-70f2-4ab9-a08e-e2b5ae3823c6.webp","category":"Bottom"},
  {"name":"MEDIUM WASH DENIM JEANS","slug":"medium-wash-denim-jeans","price":169000,"originalPrice":169000,"stock":1,"description":"Jeans medium wash potongan regular dengan lima kantong. Bahan denim klasik, tidak ada cacat. Size 32.","image":"/uploads/products/a1ff0779-407b-4cb8-a99a-9d83588751b0.webp","category":"Bottom"},
  {"name":"VINTAGE BLUE JEANS","slug":"vintage-blue-jeans","price":179000,"originalPrice":199000,"stock":1,"description":"Jeans biru vintage dengan fade natural di bagian paha dan lutut. Karakter denim lama yang khas. Size 33.","image":"/uploads/products/c09b6d6f-5745-4dc0-860f-ea248619d982.webp","category":"Bottom"},
]

async function main() {
  const categories = {}
  for (const name of ['Outerwear', 'Bottom']) {
    categories[name] = await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name, slug: name.toLowerCase() },
    })
  }

  let created = 0
  let skipped = 0
  for (const p of products) {
    const exists = await prisma.product.findUnique({ where: { slug: p.slug } })
    if (exists) {
      skipped++
      continue
    }
    const { category, ...data } = p
    await prisma.product.create({
      data: { ...data, categoryId: categories[category].id },
    })
    created++
  }

  console.log(`Produk dibuat: ${created}, dilewati (slug sudah ada): ${skipped}`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
