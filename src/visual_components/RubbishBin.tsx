import { useEffect, useRef, useState } from "preact/hooks"
import * as THREE from "three"

import CONSTANTS from "../constants"
import { handle_character_task } from "../utils/handle_character_task"


const { RUBBISH_BIN_SIZE, RUBBISH_BIN_POSITION, CHARACTER_INITIAL_POSITION } = CONSTANTS
const RECYCLING_BIN_POSITION = {
    ...RUBBISH_BIN_POSITION,
    x: RUBBISH_BIN_POSITION.x - RUBBISH_BIN_SIZE.radius * 2 - 0.1
}

export const RubbishBin = ({ scene }: { scene: THREE.Scene | undefined }) =>
{
    const [rubbish_count_target, set_rubbish_count_target] = useState(20)
    const rubbish = useRef<Rubbish>()

    useEffect(() =>
    {
        if (!scene) return

        const bins = new THREE.Group()
        scene.add(bins)

        // Rubbish bin
        const rubbish_bin_geometry = new THREE.CylinderGeometry(RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.y, 32)
        const rubbish_bin_material = new THREE.MeshStandardMaterial({ color: 0x222222 })
        const rubbish_bin_mesh = new THREE.Mesh(rubbish_bin_geometry, rubbish_bin_material)
        rubbish_bin_mesh.position.copy(RUBBISH_BIN_POSITION)
        bins.add(rubbish_bin_mesh)

        // Recycling bin
        const recycling_geometry = new THREE.CylinderGeometry(RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.y, 32)
        const recycling_material = new THREE.MeshStandardMaterial({ color: 0xbbaa66 })
        const recycling_mesh = new THREE.Mesh(recycling_geometry, recycling_material)
        recycling_mesh.position.copy(RECYCLING_BIN_POSITION)
        bins.add(recycling_mesh)


        rubbish.current = new Rubbish(bins)
        rubbish.current.update_rubbish(rubbish_count_target)

        const unsub_handle_character_task = handle_character_task(rubbish_bin_mesh.position.x, set_rubbish_count_target, rubbish.current.MAX_RUBBISH)


        // Cleanup on unmount
        return () =>
        {
            unsub_handle_character_task()

            scene.remove(bins)
            rubbish_bin_geometry.dispose()
            rubbish_bin_material.dispose()
            recycling_geometry.dispose()
            recycling_material.dispose()
        }
    }, [scene])

    rubbish.current?.update_rubbish(rubbish_count_target)

    // return <RubbishPhysicsSpawner scene={scene}/>
    return <div style={{ position: "absolute", top: 100, left: 0, color: "white", padding: 10 }}>
        Rubbish count: {rubbish_count_target}
    </div>
}


interface IRubbishData
{
    size: [number, number, number]
    position: [number, number, number]
    rotation: [number, number, number]
}
const RUBBISH_DATA: IRubbishData[] = [
    {
        "size": [
            0.09506468048363428,
            0.13789421821464481,
            0.08682845380972293
        ],
        "position": [
            0.4958844310145069,
            0.04753121105300463,
            0.7301597153766887
        ],
        "rotation": [
            0,
            3.1045914154631826,
            -1.5707963267948966
        ]
    },
    {
        "size": [
            0.012872826630212327,
            0.018969524616712745,
            0.03245573991656268
        ],
        "position": [
            0.7860343656250638,
            0.7063510269682,
            0.1315634696612779
        ],
        "rotation": [
            0,
            5.355916125226433,
            -1.5707963267948966
        ]
    },
    {
        "size": [
            0.10760425815436118,
            0.04388632530723535,
            0.05161773643625144
        ],
        "position": [
            1.087188001451381,
            0.7251673756922521,
            0.44464624430890504
        ],
        "rotation": [
            -1.5771713919001056,
            -0.24714622367011507,
            -0.005772320875245518
        ]
    },
    {
        "size": [
            0.04771040857419662,
            0.12753951048804385,
            0.09507731473280093
        ],
        "position": [
            0.5099801245774194,
            0.7233449185126283,
            0.07598112175623371
        ],
        "rotation": [
            0,
            -1.7505591664070717,
            -1.5707963267948966
        ]
    },
    {
        "size": [
            0.11141801899264317,
            0.05773317551221772,
            0.056489947505056315
        ],
        "position": [
            0.713978109198336,
            0.7281642486346015,
            0.3000527432524017
        ],
        "rotation": [
            1.5718771095469666,
            1.838465340237938,
            -0.0017033205364660469
        ]
    },
    {
        "size": [
            0.15133808773422674,
            0.14949391910814422,
            0.04548413952743491
        ],
        "position": [
            1.029458249321305,
            0.7220315824785859,
            0.2472724881619638
        ],
        "rotation": [
            -1.5794534711768493,
            -1.584716867539603,
            -0.00020052908423364297
        ]
    },
    {
        "size": [
            0.04792444501161958,
            0.13733766025595054,
            0.03333210951567494
        ],
        "position": [
            0.6492106935712135,
            0.7161371887689792,
            0.40507743052751377
        ],
        "rotation": [
            -1.5674089007509748,
            2.732399427927107,
            -0.019196270475983653
        ]
    },
    {
        "size": [
            0.13884157694103447,
            0.01915924665415119,
            0.07937449827395304
        ],
        "position": [
            0.894398785917341,
            0.7093908860201643,
            0.17465020440703627
        ],
        "rotation": [
            -0.006505776789353624,
            1.9089650611401143,
            0.00563428963234238
        ]
    },
    {
        "size": [
            0.07481453159796321,
            0.04255412886632298,
            0.10202722549984368
        ],
        "position": [
            0.6167743817254565,
            0.7399027119710101,
            0.3370883371881548
        ],
        "rotation": [
            -0.44906851009814647,
            1.1799268577311453,
            -0.018766651503041416
        ]
    },
    {
        "size": [
            0.09565283382900945,
            0.02157778060758416,
            0.033093141986547496
        ],
        "position": [
            0.802268385152713,
            0.7106214852081041,
            0.3623527029133261
        ],
        "rotation": [
            -0.001971259484331745,
            -2.117700868669064,
            -0.002693146471875309
        ]
    },
    {
        "size": [
            0.01565869054164706,
            0.08158848462329077,
            0.10570230397111646
        ],
        "position": [
            0.754444384310773,
            0.749689218240363,
            0.056571930483502564
        ],
        "rotation": [
            1.575293006193932,
            2.2795350040699343,
            -0.5131961072821225
        ]
    },
    {
        "size": [
            0.04647016452328411,
            0.020949656559699378,
            0.04766496163218562
        ],
        "position": [
            1.4375074496504314,
            0.02380785322241473,
            0.21533626671348793
        ],
        "rotation": [
            1.5685161922213569,
            0.32332703019045705,
            0.000008207360358206677
        ]
    },
    {
        "size": [
            0.04736105244809083,
            0.06811164026362439,
            0.10455290765147966
        ],
        "position": [
            0.5707919032678864,
            0.7415923526526962,
            0.42684289880988
        ],
        "rotation": [
            -1.5792725465563737,
            -0.4259714229951086,
            -1.1731154243066597
        ]
    },
    {
        "size": [
            0.015713281805129473,
            0.12034686309155411,
            0.13526588355903338
        ],
        "position": [
            0.8598950174743025,
            0.7241287879814748,
            0.23111472014560755
        ],
        "rotation": [
            2.552837226632172,
            -2.769803892053841,
            1.3752945843888145
        ]
    },
    {
        "size": [
            0.14369387902819178,
            0.15371367910427394,
            0.037552946371208505
        ],
        "position": [
            0.25939156102799815,
            0.7184071769106102,
            0.181950516002426
        ],
        "rotation": [
            1.5726614452820988,
            2.2023164142994913,
            0.0035842947493395566
        ]
    },
    {
        "size": [
            0.12580730850989447,
            0.016358107586939778,
            0.05607355244260995
        ],
        "position": [
            0.58685889652278,
            0.7378276790298007,
            0.09940240608829742
        ],
        "rotation": [
            3.1414711304779463,
            2.9579255219818643,
            0.5130812258872145
        ]
    },
    {
        "size": [
            0.035298711622759917,
            0.15488946537457718,
            0.05576190739463834
        ],
        "position": [
            -0.07248871552647061,
            0.02778841514518188,
            0.13638582101451271
        ],
        "rotation": [
            1.5706745362094678,
            1.357665553821684,
            -0.001703479676647365
        ]
    },
    {
        "size": [
            0.08470922530083233,
            0.13569706675941146,
            0.1459531354438149
        ],
        "position": [
            -0.21944034003907795,
            0.07297356160918321,
            0.4301035891501983
        ],
        "rotation": [
            1.570765502402571,
            1.5877964676694998,
            0.00001373677677745003
        ]
    },
    {
        "size": [
            0.11537118394857807,
            0.020664652403585324,
            0.08899847328682566
        ],
        "position": [
            1.0971760156855825,
            0.7098415895103809,
            0.10478203502879553
        ],
        "rotation": [
            -0.0012664578181169576,
            0.3017606716984029,
            0.007028532998686811
        ]
    },
    {
        "size": [
            0.07210908474043301,
            0.042148812154477695,
            0.10353311772692461
        ],
        "position": [
            1.1343828449075601,
            0.7360212284407681,
            0.3732232980900735
        ],
        "rotation": [
            0,
            4.086310515072185,
            -1.5707963267948966
        ]
    },
    {
        "size": [
            0.046392759010799145,
            0.11038523564860006,
            0.06147086407558594
        ],
        "position": [
            0.28704752720321886,
            0.7305082443318179,
            0.30648633810268056
        ],
        "rotation": [
            -1.5696042362149216,
            1.6802901988957695,
            -0.0009885490299810784
        ]
    },
    {
        "size": [
            0.08111624731318817,
            0.12443005766067032,
            0.13635947764982037
        ],
        "position": [
            0.9433485170414693,
            0.7611561861851055,
            0.36946107860634614
        ],
        "rotation": [
            -3.126224364360773,
            1.231754649795501,
            0.000004223869831883401
        ]
    },
    {
        "size": [
            0.11231949007379478,
            0.012626401811172918,
            0.12479606919110309
        ],
        "position": [
            0.38320196515156923,
            0.728520782258896,
            0.13121721215909096
        ],
        "rotation": [
            0.21381752212368907,
            1.5184423586979194,
            -0.170224503520177
        ]
    },
    {
        "size": [
            0.09335091663614267,
            0.06129141937375108,
            0.03664420015063111
        ],
        "position": [
            0.47307661843336635,
            0.7178707234477144,
            0.2710161812313852
        ],
        "rotation": [
            -1.561252857568345,
            1.9026506238029903,
            0.004072610990535825
        ]
    },
    {
        "size": [
            0.09863909779143822,
            0.07028084712276102,
            0.07643561979295256
        ],
        "position": [
            0.4377947783888554,
            0.7493161641671783,
            0.45835314680922834
        ],
        "rotation": [
            0,
            4.003109828874138,
            -1.5707963267948966
        ]
    },
    {
        "size": [
            0.05671695067201355,
            0.1562228864233631,
            0.07038349980634274
        ],
        "position": [
            0.4844009894291759,
            0.7660600060411508,
            0.3939317189074789
        ],
        "rotation": [
            1.162004715829711,
            0.8934535158195329,
            0.11194741646783184
        ]
    },
    {
        "size": [
            0.09280590788691048,
            0.022449082029305935,
            0.09260199694157768
        ],
        "position": [
            0.8805493233134403,
            0.010764144991738783,
            0.6888126009201087
        ],
        "rotation": [
            -3.1283270375210086,
            1.2135961947256848,
            -0.005129262367405442
        ]
    },
    {
        "size": [
            0.0234623136659401,
            0.12887705080191508,
            0.023115275250367336
        ],
        "position": [
            0.1282286978281097,
            0.01173031491943749,
            0.22940136555114954
        ],
        "rotation": [
            0,
            1.3485559483547966,
            1.5707963267948966
        ]
    },
    {
        "size": [
            0.0684281863353831,
            0.13285662912476803,
            0.07362461942896228
        ],
        "position": [
            0.6650498863445936,
            0.034213125411132535,
            0.6319946994911481
        ],
        "rotation": [
            0,
            -6.228090060299039,
            1.5707963267948966
        ]
    },
    {
        "size": [
            0.08346598760795321,
            0.09344317406699185,
            0.14217174820008419
        ],
        "position": [
            0.49729697659201366,
            0.7776205065486155,
            0.2931737823391788
        ],
        "rotation": [
            0,
            -5.09831808177405,
            1.5707963267948966
        ]
    },
    {
        "size": [
            0.06089250962489269,
            0.05783270693100816,
            0.07414048587879715
        ],
        "position": [
            1.5547436175667595,
            0.030444243723341775,
            0.21462336660653886
        ],
        "rotation": [
            0,
            3.250072877820292,
            1.5707963267948966
        ]
    },
    {
        "size": [
            0.09007373348816636,
            0.10140917373068818,
            0.14164142192163584
        ],
        "position": [
            0.32736286809976484,
            0.7805586885046056,
            0.3722343418939205
        ],
        "rotation": [
            1.5714058333512235,
            -1.4720203309845774,
            0.8473204783222363
        ]
    },
    {
        "size": [
            0.02277075063655897,
            0.014614742453063299,
            0.12097643753982079
        ],
        "position": [
            0.7084695537664133,
            0.7072779946072947,
            0.13428995892132212
        ],
        "rotation": [
            3.1414108275306662,
            1.2649831164135308,
            0.0011960753554133856
        ]
    },
    {
        "size": [
            0.11492132121561342,
            0.12702108121498398,
            0.10729711857057447
        ],
        "position": [
            1.0517452110595933,
            0.8139618417204144,
            0.4260006476207342
        ],
        "rotation": [
            0.001043497821854816,
            -1.9176626131683654,
            -0.00241320210063235
        ]
    },
    {
        "size": [
            0.14992317343819447,
            0.11715017230277776,
            0.12791191666576718
        ],
        "position": [
            0.2441251226647326,
            0.8220811630965283,
            0.20503014902258532
        ],
        "rotation": [
            -0.055774180700877404,
            -1.831762459608898,
            -1.3579614954272219
        ]
    },
    {
        "size": [
            0.016369200382446044,
            0.12619050010707136,
            0.04466236746869254
        ],
        "position": [
            0.5067233471087669,
            0.7509073143152779,
            0.17607407409123224
        ],
        "rotation": [
            -0.36795189921225024,
            -1.4943089978541724,
            1.4592090819126726
        ]
    },
    {
        "size": [
            0.10693100753463725,
            0.1365047646925383,
            0.016684858744186768
        ],
        "position": [
            -0.026667538602037834,
            0.07343196652340736,
            0.06344748430233563
        ],
        "rotation": [
            2.287058842449559,
            1.3100441393687394,
            0.922053649591356
        ]
    },
    {
        "size": [
            0.14332782651724368,
            0.1435587162638097,
            0.0840561434051608
        ],
        "position": [
            0.6812247573756689,
            0.7786296560003292,
            0.20229361747338423
        ],
        "rotation": [
            -1.0835711250094997,
            -3.1064892479844906,
            -0.11824268799274071
        ]
    },
    {
        "size": [
            0.10213747532926362,
            0.12646005386720177,
            0.0866178083603223
        ],
        "position": [
            1.0071508747852795,
            0.7642950676982218,
            0.10956822393092862
        ],
        "rotation": [
            3.0743943562001848,
            0.25083184164537553,
            -1.3292917938467097
        ]
    },
    {
        "size": [
            0.06455566266035859,
            0.14090113853187042,
            0.0783992341477309
        ],
        "position": [
            0.06762871775888056,
            0.03874652605337751,
            0.08251511711607308
        ],
        "rotation": [
            1.5798914032376363,
            -0.6854541321195686,
            -0.007259466870204338
        ]
    },
    {
        "size": [
            0.01533729893342757,
            0.10402164295484087,
            0.07565782201787569
        ],
        "position": [
            1.0012488591429407,
            0.02580355812049278,
            0.7013072106575069
        ],
        "rotation": [
            1.5872457145724208,
            2.9125464922552053,
            -1.0139510122467659
        ]
    },
    {
        "size": [
            0.09456137428955655,
            0.028243598754252454,
            0.13898729943028332
        ],
        "position": [
            0.9204272275861014,
            0.03185459786915533,
            0.7468197084183752
        ],
        "rotation": [
            -3.1401885229408673,
            -0.32675430836981234,
            -0.4222668527160734
        ]
    },
    {
        "size": [
            0.10683337406505997,
            0.05763397683658018,
            0.07018187294449263
        ],
        "position": [
            0.7759690215949161,
            0.7628063051194551,
            0.10506146726127154
        ],
        "rotation": [
            -1.7185449527076355,
            -1.0670792570941332,
            -1.210240577272949
        ]
    },
    {
        "size": [
            0.07911819458250732,
            0.04513554578231002,
            0.03573107135749873
        ],
        "position": [
            0.6011420574063004,
            0.739541883245461,
            0.04040672210418559
        ],
        "rotation": [
            0,
            5.997151987163651,
            1.5707963267948966
        ]
    },
    {
        "size": [
            0.14215296420889142,
            0.15528296941979838,
            0.1215111372223397
        ],
        "position": [
            1.4920319511823297,
            0.07763993980522083,
            0.11273422751052785
        ],
        "rotation": [
            0.000012121502291826558,
            -1.459268944861433,
            0.000010795262553467824
        ]
    },
    {
        "size": [
            0.01909070392367155,
            0.09198321420040295,
            0.08465950433232197
        ],
        "position": [
            0.8003649367135529,
            0.7308841489381909,
            0.37053802601529695
        ],
        "rotation": [
            0,
            -3.2431034358719573,
            -1.5707963267948966
        ]
    },
    {
        "size": [
            0.14489029856333188,
            0.0915173778355945,
            0.14411286470445325
        ],
        "position": [
            0.0026626514431304284,
            0.045757382239306484,
            0.2738996335395765
        ],
        "rotation": [
            3.1415897920799387,
            -1.6910433936665983,
            -4.425809564468428e-8
        ]
    },
    {
        "size": [
            0.010519538931044395,
            0.08735466695025068,
            0.13014131721721117
        ],
        "position": [
            0.3516099604725852,
            0.7427672298856016,
            0.0409021320108802
        ],
        "rotation": [
            0.000004814190799323483,
            1.3161967963387402,
            -0.35627536988436553
        ]
    },
    {
        "size": [
            0.13716896309099003,
            0.0455656748533257,
            0.08843877630465899
        ],
        "position": [
            0.5886541022715318,
            0.8078895891810323,
            0.35404446895945574
        ],
        "rotation": [
            -1.1758701503770757,
            -2.178930569180343,
            -0.03902945714199826
        ]
    },
    {
        "size": [
            0.1553829675108952,
            0.017300106175419487,
            0.035607322627851955
        ],
        "position": [
            0.6176849223552084,
            0.7516333899382054,
            0.10322809848163349
        ],
        "rotation": [
            1.5593135652930579,
            -2.957463536758193,
            0.4819655387204752
        ]
    }
]

class Rubbish
{
    private _MAX_RUBBISH = RUBBISH_DATA.length
    private _rubbish: THREE.Mesh[] = []

    constructor(bins: THREE.Group)
    {
        function render_rubbish(rubbish: IRubbishData)
        {
            const rubbish_geometry = new THREE.BoxGeometry(...rubbish.size)
            const rubbish_material = new THREE.MeshStandardMaterial({ color: 0x888888 })
            const rubbish_mesh = new THREE.Mesh(rubbish_geometry, rubbish_material)
            rubbish_mesh.position.set(...rubbish.position)
            rubbish_mesh.rotation.set(...rubbish.rotation)

            bins.add(rubbish_mesh)
            return rubbish_mesh
        }

        RUBBISH_DATA.forEach(rubbish =>
        {
            this._rubbish.push(render_rubbish(rubbish))
        })
    }

    get MAX_RUBBISH() { return this._MAX_RUBBISH }

    update_rubbish(rubbish_count_target: number)
    {
        // Make sure we only display rubbishes up to the target and hide the
        // rest until they are needed
        for (let i = 0; i < this._MAX_RUBBISH; ++i)
        {
            this._rubbish[i]!.visible = (i < rubbish_count_target)
        }
    }
}




// import * as CANNON from "cannon-es"

// export const RubbishPhysicsSpawner = ({ scene }: { scene: THREE.Scene | undefined }) => {

//     useEffect(() => {
//         if (!scene) return

//         // Setup world
//         const world = new CANNON.World({
//             gravity: new CANNON.Vec3(0, -9.82, 0),
//         })

//         // Add a ground plane (floor)
//         const groundBody = new CANNON.Body({
//             mass: 0,
//             shape: new CANNON.Plane(),
//             position: new CANNON.Vec3(0, 0, 0),
//         })
//         // Rotate so it's horizontal
//         groundBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0)
//         world.addBody(groundBody)

//         // Adding two bins as static cylinders is weird as rubbish falls and
//         // gets stuck between them.  So instead just add a block to represent
//         // them
//         const bin1 = new CANNON.Body({
//             mass: 0,
//             // shape: new CANNON.Cylinder(RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.y, 32),
//             shape: new CANNON.Box(new CANNON.Vec3(RUBBISH_BIN_SIZE.radius*2, RUBBISH_BIN_SIZE.radius*0.9, RUBBISH_BIN_SIZE.y / 2)),
//             position: new CANNON.Vec3((RUBBISH_BIN_POSITION.x + RECYCLING_BIN_POSITION.x) / 2, RUBBISH_BIN_POSITION.y, RUBBISH_BIN_POSITION.z),
//         })
//         bin1.quaternion.setFromEuler(-Math.PI / 2, 0, 0)
//         world.addBody(bin1)

//         // const bin2 = new CANNON.Body({
//         //     mass: 0,
//         //     // shape: new CANNON.Cylinder(RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.y, 32),
//         //     shape: new CANNON.Box(new CANNON.Vec3(RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.radius, RUBBISH_BIN_SIZE.y / 2)),
//         //     position: new CANNON.Vec3(RECYCLING_BIN_POSITION.x, RECYCLING_BIN_POSITION.y + 0.1, RECYCLING_BIN_POSITION.z),
//         // })
//         // bin2.quaternion.setFromEuler(-Math.PI / 2, 0, 0)
//         // world.addBody(bin2)

//         // Add wall to contain the rubbish
//         const wallShape = new CANNON.Box(new CANNON.Vec3(BACK_WALL.width / 2, (BACK_WALL.height) / 2, (BACK_WALL.depth) / 2))
//         const wallBody = new CANNON.Body({
//             mass: 0,
//             shape: wallShape,
//             position: new CANNON.Vec3(BACK_WALL.x, (BACK_WALL.height) / 2, BACK_WALL.z),
//         })
//         world.addBody(wallBody)



//         // Generate 50 random cuboids
//         const cuboids: {
//             size: [number, number, number],
//             body: CANNON.Body,
//             mesh: THREE.Mesh
//         }[] = []

//         function generation_cuboid(scene: THREE.Scene)
//         {
//             const sx = 0.01 + Math.random() * 0.15
//             const sy = 0.01 + Math.random() * 0.15
//             const sz = 0.01 + Math.random() * 0.15

//             // Randomly drop above one of the bins or nearby
//             const binOffset = (Math.random() < 0.5 ? 0 : -RUBBISH_BIN_SIZE.radius * 2 - 0.1)
//             const px = RUBBISH_BIN_POSITION.x + binOffset + (Math.random() - 0.5) * 0.5
//             const py = RUBBISH_BIN_POSITION.y + RUBBISH_BIN_SIZE.y
//             const pz = RUBBISH_BIN_POSITION.z + (Math.random() - 0.5) * 0.5

//             // Random rotation
//             const rx = Math.random() * Math.PI * 2
//             const ry = Math.random() * Math.PI * 2
//             const rz = Math.random() * Math.PI * 2

//             const shape = new CANNON.Box(new CANNON.Vec3(sx / 2, sy / 2, sz / 2))
//             const body = new CANNON.Body({
//                 mass: 0.1,
//                 position: new CANNON.Vec3(px, py, pz),
//                 shape,
//             })
//             body.quaternion.setFromEuler(rx, ry, rz)
//             world.addBody(body)

//             // Create THREE.Mesh for visualization
//             const geometry = new THREE.BoxGeometry(sx, sy, sz)
//             const material = new THREE.MeshStandardMaterial({ color: 0x888888 })
//             const mesh = new THREE.Mesh(geometry, material)
//             scene.add(mesh)

//             cuboids.push({ size: [sx, sy, sz], body, mesh })
//         }

//         // Animate: step physics and update meshes
//         let steps = 0
//         const max_steps = 1200 // ~20 seconds at 60Hz
//         let waited_since_last_spawn = 100
//         function animate() {
//             if (steps > max_steps)
//             {
//                 const to_euler = (q: CANNON.Quaternion) => {
//                     const e = new CANNON.Vec3()
//                     q.toEuler(e, "YZX")
//                     return [e.x, e.y, e.z]
//                 }
//                 const output = cuboids.map(({ size, body }) => ({
//                     size,
//                     position: [body.position.x, body.position.y, body.position.z],
//                     rotation: to_euler(body.quaternion),
//                 }))
//                 console.log("Cuboid data for hard-coding:", JSON.stringify(output, null, 2))
//                 return
//             }
//             ++steps

//             if (cuboids.length < MAX_RUBBISH && waited_since_last_spawn <= 0)
//             {
//                 generation_cuboid(scene!)
//                 waited_since_last_spawn = 10
//             }
//             --waited_since_last_spawn

//             world.step(1 / 60)
//             for (const { body, mesh } of cuboids)
//             {
//                 mesh.position.copy(body.position as unknown as THREE.Vector3)
//                 mesh.quaternion.copy(body.quaternion as unknown as THREE.Quaternion)
//             }
//             requestAnimationFrame(animate)
//         }
//         animate()

//     }, [scene])

//     return null
// }
